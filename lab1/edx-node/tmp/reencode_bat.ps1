$files = @('C:\kafka_2.13-4.2.0\bin\windows\kafka-run-class.bat','C:\kafka_2.13-4.2.0\bin\windows\kafka-server-start.bat')
foreach($f in $files){
  if(Test-Path $f){
    Write-Output ("Re-encoding: " + $f)
    $text = Get-Content $f -Raw
    # Save as ASCII to avoid BOM
    Set-Content -Path $f -Value $text -Encoding ASCII
    Write-Output ("Re-encoded (ASCII): " + $f)
  } else {
    Write-Output ("Not found: " + $f)
  }
}
Write-Output 'Done.'
