$body = @{
    host = "example.com"
    name = "Test User"
    email = "test@example.com"
    message = "Test message from PowerShell"
} | ConvertTo-Json

$response = Invoke-RestMethod -Uri "http://localhost:3000/api/contacts" -Method Post -Body $body -ContentType "application/json"

Write-Host "Response:" -ForegroundColor Green
$response | ConvertTo-Json -Depth 10
