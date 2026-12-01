param([string]$Path)
$sig = @'
using System;
using System.Runtime.InteropServices;
public static class RM {
  [StructLayout(LayoutKind.Sequential)] public struct RM_UNIQUE_PROCESS { public int dwProcessId; public System.Runtime.InteropServices.ComTypes.FILETIME ProcessStartTime; }
  [StructLayout(LayoutKind.Sequential, CharSet=CharSet.Unicode)] public struct RM_PROCESS_INFO {
    public RM_UNIQUE_PROCESS Process;
    [MarshalAs(UnmanagedType.ByValTStr, SizeConst=256)] public string strAppName;
    [MarshalAs(UnmanagedType.ByValTStr, SizeConst=64)] public string strServiceShortName;
    public uint ApplicationType; public uint AppStatus; public uint TSSessionId;
    [MarshalAs(UnmanagedType.Bool)] public bool bRestartable;
  }
  [DllImport("rstrtmgr.dll", CharSet=CharSet.Unicode)] public static extern int RmStartSession(out uint pSessionHandle, int dwSessionFlags, string strSessionKey);
  [DllImport("rstrtmgr.dll", CharSet=CharSet.Unicode)] public static extern int RmRegisterResources(uint pSessionHandle, uint nFiles, string[] rgsFilenames, uint nApplications, [In] RM_UNIQUE_PROCESS[] rgApplications, uint nServices, string[] rgsServiceNames);
  [DllImport("rstrtmgr.dll")] public static extern int RmGetList(uint dwSessionHandle, out uint pnProcInfoNeeded, ref uint pnProcInfo, [In, Out] RM_PROCESS_INFO[] rgAffectedApps, ref uint lpdwRebootReasons);
  [DllImport("rstrtmgr.dll")] public static extern int RmEndSession(uint pSessionHandle);
}
'@
Add-Type -TypeDefinition $sig -Language CSharp
$key = [System.Guid]::NewGuid().ToString()
$h = 0
[RM]::RmStartSession([ref]$h, 0, $key) | Out-Null
$null = [RM]::RmRegisterResources($h, 1, @($Path), 0, $null, 0, $null)
$needed = 0; $reasons = 0
$null = [RM]::RmGetList($h, [ref]$needed, [ref]$reasons, $null, [ref]$reasons)
if ($needed -gt 0) {
  $info = New-Object 'RM+RM_PROCESS_INFO[]' $needed
  $null = [RM]::RmGetList($h, [ref]$needed, [ref]$reasons, $info, [ref]$reasons)
  foreach ($i in $info) {
    $p = Get-Process -Id $i.Process.dwProcessId -ErrorAction SilentlyContinue
    $cmd = (Get-CimInstance Win32_Process -Filter "ProcessId=$($i.Process.dwProcessId)" -ErrorAction SilentlyContinue).CommandLine
    "PID $($i.Process.dwProcessId)  APP=$($i.strAppName)"
    if ($p) { "   name=$($p.ProcessName) path=$($p.Path)" }
    if ($cmd) { "   cmd=$cmd" }
  }
} else { "no holder found (needed=0)" }
[RM]::RmEndSession($h) | Out-Null
