<#
.SYNOPSIS
PowerShell runner for standalone skill repository pmg-beta-program-feedback-triage.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/pmg-beta-program-feedback-triage'
)

$ErrorActionPreference = 'Stop'
$SkillId = '267'
$SkillSlug = 'pmg-beta-program-feedback-triage'
$RepoUrl = 'https://github.com/vbc-official/pmg-beta-program-feedback-triage.git'

$RequiredInputs = @(
    @{ Field = 'Beta Feature & Learning Objectives'; Detail = 'What is being tested and the top 3 product/technical questions the beta must answer.' },
    @{ Field = 'Target Cohort Size & Criteria'; Detail = 'Ideal tester profile (plan tier, usage volume, willingness to tolerate rough edges).' },
    @{ Field = 'Beta Duration & Support Channel'; Detail = 'Length of beta window (typically 2 to 6 weeks) and feedback channels (Slack, in-app widget, weekly calls).' },
    @{ Field = 'GA Graduation Criteria'; Detail = 'Minimum usage, reliability, and satisfaction thresholds required to exit beta.' }
)
$Checklist = @(
    'Beta charter with learning goals, wave schedule, and quantitative GA exit gates.',
    'Tester recruitment criteria, intake form, and onboarding welcome kit.',
    '48-hour feedback triage board (Blocker Bug / UX Friction / Post-GA / Docs).',
    'End-of-beta GA Readiness Scorecard with Go / Extend / Kill recommendation.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Running Structured Private Betas and Triaging Early Adopter Feedback'
            Category = 'Product Management & Agile'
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
