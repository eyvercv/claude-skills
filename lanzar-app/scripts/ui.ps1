# ui.ps1 <pid> <accion>...  accion: "=Texto" pulsa, "?" lista, "+N" espera N ms, "foto:ruta"
# Maneja una ventana por su accesibilidad: no mueve el raton ni trae la ventana al frente.
param([int]$id,[Parameter(ValueFromRemainingArguments)][string[]]$do)
Add-Type -AssemblyName UIAutomationClient,UIAutomationTypes
$A=[System.Windows.Automation.AutomationElement]
$c=New-Object System.Windows.Automation.PropertyCondition($A::ProcessIdProperty,$id)
$w=$A::RootElement.FindFirst('Children',$c)
if(!$w){"sin ventana";exit 1}
foreach($d in $do){
 if($d -eq '?'){ $w.FindAll('Descendants',[System.Windows.Automation.Condition]::TrueCondition)|%{$_.Current.ControlType.ProgrammaticName.Substring(12)+' | '+$_.Current.Name+' | '+[string]$_.Current.BoundingRectangle} }
 elseif($d[0] -eq '+'){ Start-Sleep -Milliseconds ([int]$d.Substring(1)) }
 elseif($d.StartsWith('foto:')){ & python -X utf8 "$PSScriptRoot\ventana.py" $id foto $d.Substring(5) }
 elseif($d[0] -eq '='){
  $n=New-Object System.Windows.Automation.PropertyCondition($A::NameProperty,$d.Substring(1))
  $ok=$false
  foreach($e in $w.FindAll('Descendants',$n)){ $p=$null
   if($e.Current.ControlType.ProgrammaticName -eq 'ControlType.Text'){continue}
   if($e.TryGetCurrentPattern([System.Windows.Automation.InvokePattern]::Pattern,[ref]$p)){$p.Invoke();$ok=$true;break}
   if($e.TryGetCurrentPattern([System.Windows.Automation.TogglePattern]::Pattern,[ref]$p)){$p.Toggle();$ok=$true;break}
   if($e.TryGetCurrentPattern([System.Windows.Automation.SelectionItemPattern]::Pattern,[ref]$p)){$p.Select();$ok=$true;break} }
  if(!$ok){"no se pulsa $d"}
 } }
