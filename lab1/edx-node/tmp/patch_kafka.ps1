$files = @('C:\kafka_2.13-4.2.0\bin\windows\kafka-run-class.bat','C:\kafka_2.13-4.2.0\bin\windows\kafka-server-start.bat')
foreach($f in $files){
  if(Test-Path $f){
    Copy-Item $f ("$f.bak") -Force
    Write-Output ("Backup created: " + $f + ".bak")
    $content = Get-Content $f -Raw
    $lines = $content -split '\r?\n'
    $new = $lines | Where-Object { $_ -notmatch 'wmic' }
    if(-not ($new -join "`n" -match 'set KAFKA_PID=')){
      $new = @('set KAFKA_PID=') + $new
    }
    $new -join "`r`n" | Set-Content $f -Encoding UTF8
    Write-Output ("Patched: " + $f)
  } else {
    Write-Output ("Not found: " + $f)
  }
}
Write-Output 'Patch script completed.'
