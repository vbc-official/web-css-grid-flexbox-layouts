<#
.SYNOPSIS
PowerShell runner for standalone skill repository web-css-grid-flexbox-layouts.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/web-css-grid-flexbox-layouts'
)

$ErrorActionPreference = 'Stop'
$SkillId = '008'
$SkillSlug = 'web-css-grid-flexbox-layouts'
$RepoUrl = 'https://github.com/vbc-official/web-css-grid-flexbox-layouts.git'

$RequiredInputs = @(
    @{ Field = 'Layout Wireframe or Spec'; Detail = 'Target visual structure across mobile, tablet, and desktop viewports, including sticky/scrollable regions.' },
    @{ Field = 'Content Variability'; Detail = 'Minimum/maximum text lengths, dynamic item counts, and truncation or wrapping rules.' },
    @{ Field = 'Browser Support Matrix'; Detail = 'Target browser baseline (e.g., Baseline 2023+ for `subgrid` and `@container`) and fallback expectations.' },
    @{ Field = 'Styling System'; Detail = 'Plain CSS, CSS Modules, Tailwind CSS, or CSS-in-JS.' }
)
$Checklist = @(
    'Clean CSS/Tailwind layout implementation using Grid, Flexbox, Subgrid, and Container Queries.',
    'Overflow-safe `minmax(0, 1fr)` and `min-width: 0` guards on text/media tracks.',
    'Logical CSS properties for directional adaptability.',
    'Verified zero horizontal scroll across 320px-1440px and 200% zoom.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Modern CSS Grid, Flexbox, Subgrid, and Container Queries'
            Category = 'Frontend & Web Engineering'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
