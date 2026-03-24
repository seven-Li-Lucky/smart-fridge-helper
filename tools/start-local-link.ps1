# Smart Fridge Helper local static server (TCP-based, no HttpListener ACL required).

param(
    [int]$Port = 8080,
    # 默认站点根目录为脚本所在目录的上一级（项目根目录）。
    [string]$RootPath = (Join-Path (Split-Path -Parent $MyInvocation.MyCommand.Path) "..")
)


$RootPath = [System.IO.Path]::GetFullPath($RootPath)

if (-not (Test-Path -LiteralPath $RootPath)) {
    Write-Error "Site root does not exist: $RootPath"
    exit 1
}

function Get-ContentType {
    param([string]$FilePath)
    $ext = [System.IO.Path]::GetExtension($FilePath).ToLowerInvariant()
    switch ($ext) {
        ".html" { "text/html; charset=utf-8" }
        ".htm"  { "text/html; charset=utf-8" }
        ".css"  { "text/css; charset=utf-8" }
        ".js"   { "application/javascript; charset=utf-8" }
        ".json" { "application/json; charset=utf-8" }
        ".png"  { "image/png" }
        ".jpg"  { "image/jpeg" }
        ".jpeg" { "image/jpeg" }
        ".gif"  { "image/gif" }
        ".svg"  { "image/svg+xml" }
        ".ico"  { "image/x-icon" }
        default { "application/octet-stream" }
    }
}

function Get-LocalIPv4List {
    $interfaces = [System.Net.NetworkInformation.NetworkInterface]::GetAllNetworkInterfaces() |
        Where-Object { $_.OperationalStatus -eq "Up" }

    $ipSet = @{}

    foreach ($interface in $interfaces) {
        $ipProps = $interface.GetIPProperties()
        foreach ($unicast in $ipProps.UnicastAddresses) {
            if ($unicast.Address.AddressFamily -ne [System.Net.Sockets.AddressFamily]::InterNetwork) {
                continue
            }

            $ip = $unicast.Address.ToString()
            if ($ip -eq "127.0.0.1") {
                continue
            }
            $ipSet[$ip] = $true
        }
    }

    return $ipSet.Keys
}

function Get-StatusText {
    param([int]$StatusCode)
    switch ($StatusCode) {
        200 { "OK" }
        403 { "Forbidden" }
        404 { "Not Found" }
        405 { "Method Not Allowed" }
        default { "Internal Server Error" }
    }
}

function Send-Response {
    param(
        [System.Net.Sockets.NetworkStream]$Stream,
        [int]$StatusCode,
        [string]$ContentType,
        [byte[]]$BodyBytes,
        [bool]$HeadOnly = $false
    )

    $statusText = Get-StatusText -StatusCode $StatusCode
    $header = "HTTP/1.1 $StatusCode $statusText`r`n" +
        "Content-Type: $ContentType`r`n" +
        "Content-Length: $($BodyBytes.Length)`r`n" +
        "Connection: close`r`n`r`n"

    $headerBytes = [System.Text.Encoding]::ASCII.GetBytes($header)
    $Stream.Write($headerBytes, 0, $headerBytes.Length)

    if (-not $HeadOnly -and $BodyBytes.Length -gt 0) {
        $Stream.Write($BodyBytes, 0, $BodyBytes.Length)
    }
}

function Handle-Client {
    param([System.Net.Sockets.TcpClient]$Client)

    try {
        $stream = $Client.GetStream()
        $reader = New-Object System.IO.StreamReader($stream, [System.Text.Encoding]::UTF8, $false, 1024, $true)

        $requestLine = $reader.ReadLine()
        if ([string]::IsNullOrWhiteSpace($requestLine)) {
            return
        }

        while ($true) {
            $headerLine = $reader.ReadLine()
            if ($headerLine -eq $null -or $headerLine -eq "") {
                break
            }
        }

        $parts = $requestLine.Split(" ")
        if ($parts.Length -lt 2) {
            $body = [System.Text.Encoding]::UTF8.GetBytes("500 Internal Server Error")
            Send-Response -Stream $stream -StatusCode 500 -ContentType "text/plain; charset=utf-8" -BodyBytes $body
            return
        }

        $method = $parts[0].ToUpperInvariant()
        $urlPath = $parts[1]

        if ($method -ne "GET" -and $method -ne "HEAD") {
            $body = [System.Text.Encoding]::UTF8.GetBytes("405 Method Not Allowed")
            Send-Response -Stream $stream -StatusCode 405 -ContentType "text/plain; charset=utf-8" -BodyBytes $body
            return
        }

        $pathOnly = $urlPath.Split("?")[0]
        $relativePath = [System.Uri]::UnescapeDataString($pathOnly).TrimStart("/")
        if ([string]::IsNullOrWhiteSpace($relativePath)) {
            $relativePath = "index.html"
        }

        $targetPath = Join-Path $RootPath $relativePath
        $targetPath = [System.IO.Path]::GetFullPath($targetPath)

        if (-not $targetPath.StartsWith($RootPath, [System.StringComparison]::OrdinalIgnoreCase)) {
            $body = [System.Text.Encoding]::UTF8.GetBytes("403 Forbidden")
            Send-Response -Stream $stream -StatusCode 403 -ContentType "text/plain; charset=utf-8" -BodyBytes $body -HeadOnly ($method -eq "HEAD")
            return
        }

        if (Test-Path -LiteralPath $targetPath -PathType Container) {
            $targetPath = Join-Path $targetPath "index.html"
        }

        if (-not (Test-Path -LiteralPath $targetPath -PathType Leaf)) {
            $body = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
            Send-Response -Stream $stream -StatusCode 404 -ContentType "text/plain; charset=utf-8" -BodyBytes $body -HeadOnly ($method -eq "HEAD")
            return
        }

        $fileBytes = [System.IO.File]::ReadAllBytes($targetPath)
        $contentType = Get-ContentType -FilePath $targetPath
        Send-Response -Stream $stream -StatusCode 200 -ContentType $contentType -BodyBytes $fileBytes -HeadOnly ($method -eq "HEAD")
    }
    catch {
        try {
            $stream = $Client.GetStream()
            $body = [System.Text.Encoding]::UTF8.GetBytes("500 Internal Server Error")
            Send-Response -Stream $stream -StatusCode 500 -ContentType "text/plain; charset=utf-8" -BodyBytes $body
        } catch {}
    }
    finally {
        $Client.Close()
    }
}

$listener = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Any, $Port)

try {
    $listener.Start()

    Write-Host ""
    Write-Host "=========================================="
    Write-Host "Smart Fridge local share is running."
    Write-Host "Site root: $RootPath"
    Write-Host "Local URL: http://localhost:$Port/"
    foreach ($ip in (Get-LocalIPv4List)) {
        Write-Host "LAN URL:   http://$ip`:$Port/"
    }
    Write-Host "Press Ctrl+C to stop."
    Write-Host "=========================================="
    Write-Host ""

    while ($true) {
        $client = $listener.AcceptTcpClient()
        Handle-Client -Client $client
    }
}
catch {
    Write-Error "Failed to start server on port $Port."
    Write-Error $_.Exception.Message
    exit 1
}
finally {
    $listener.Stop()
}
