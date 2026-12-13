# Original, offline vector-style artwork. No remote image dependency.
Add-Type -AssemblyName System.Drawing
$assetRoot = Join-Path $PSScriptRoot '..\assets'
foreach ($variant in @(@{Name='blue';Light='#6C8CE4';Dark='#294FA9'}, @{Name='sand';Light='#E0D3B7';Dark='#9F9075'})) {
    $bitmap = New-Object System.Drawing.Bitmap 1200,480
    $g = [System.Drawing.Graphics]::FromImage($bitmap)
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $g.Clear([System.Drawing.Color]::Transparent)
    $shadow = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(20,25,40,65))
    $g.FillEllipse($shadow,100,368,1010,56)
    $body = New-Object System.Drawing.Drawing2D.GraphicsPath
    $body.AddBezier(91,287,100,257,159,240,240,226)
    $body.AddBezier(240,226,297,194,336,135,407,125)
    $body.AddBezier(407,125,480,112,657,110,727,129)
    $body.AddBezier(727,129,779,143,847,198,879,220)
    $body.AddBezier(879,220,966,224,1058,247,1091,277)
    $body.AddBezier(1091,277,1113,296,1114,337,1095,355)
    $body.AddLine(1095,355,99,355)
    $body.AddBezier(99,355,77,339,79,307,91,287)
    $body.CloseFigure()
    $brush = New-Object System.Drawing.Drawing2D.LinearGradientBrush ([System.Drawing.Point]::new(0,170)),([System.Drawing.Point]::new(0,360)),([System.Drawing.ColorTranslator]::FromHtml($variant.Light)),([System.Drawing.ColorTranslator]::FromHtml($variant.Dark))
    $g.FillPath($brush,$body)
    $window = New-Object System.Drawing.Drawing2D.GraphicsPath
    $window.AddBezier(279,224,330,183,365,145,414,140)
    $window.AddBezier(414,140,494,127,656,128,717,144)
    $window.AddBezier(717,144,758,155,808,197,835,222)
    $window.CloseFigure()
    $glass = New-Object System.Drawing.SolidBrush ([System.Drawing.ColorTranslator]::FromHtml('#263B4C'))
    $g.FillPath($glass,$window)
    $reflection = New-Object System.Drawing.SolidBrush ([System.Drawing.ColorTranslator]::FromHtml('#465D6B'))
    $g.FillPolygon($reflection, [System.Drawing.Point[]]@([System.Drawing.Point]::new(328,215),[System.Drawing.Point]::new(425,146),[System.Drawing.Point]::new(538,142),[System.Drawing.Point]::new(469,215)))
    $pillar = New-Object System.Drawing.Pen ([System.Drawing.ColorTranslator]::FromHtml('#243445')),14
    $g.DrawLine($pillar,559,135,567,225)
    $g.DrawLine($pillar,729,150,747,225)
    $seam = New-Object System.Drawing.Pen ([System.Drawing.Color]::FromArgb(90,20,40,65)),2
    $g.DrawLine($seam,566,233,568,333)
    $g.DrawLine($seam,748,233,772,333)
    $g.DrawLine($seam,339,233,309,332)
    $trim = New-Object System.Drawing.Pen ([System.Drawing.ColorTranslator]::FromHtml('#263544')),9
    $g.DrawLine($trim,320,345,850,345)
    $shine = New-Object System.Drawing.Pen ([System.Drawing.Color]::FromArgb(110,255,255,255)),3
    $g.DrawLine($shine,331,245,934,245)
    foreach ($wheelX in @(282,914)) {
        $g.FillEllipse($glass,$wheelX-77,277,154,154)
        $rubber = New-Object System.Drawing.SolidBrush ([System.Drawing.ColorTranslator]::FromHtml('#19242D'))
        $g.FillEllipse($rubber,$wheelX-66,288,132,132)
        $rim = New-Object System.Drawing.SolidBrush ([System.Drawing.ColorTranslator]::FromHtml('#AAB8C3'))
        $g.FillEllipse($rim,$wheelX-45,309,90,90)
        $g.FillEllipse($glass,$wheelX-32,322,64,64)
        $spoke = New-Object System.Drawing.Pen ([System.Drawing.ColorTranslator]::FromHtml('#CBD4DA')),7
        for($angle=0; $angle -lt 360; $angle+=60) {
            $radians = $angle * [Math]::PI / 180
            $g.DrawLine($spoke,$wheelX,354,[single]($wheelX+[Math]::Cos($radians)*37),[single](354+[Math]::Sin($radians)*37))
        }
        $g.FillEllipse($rim,$wheelX-10,344,20,20)
        $rubber.Dispose(); $rim.Dispose(); $spoke.Dispose()
    }
    $light = New-Object System.Drawing.SolidBrush ([System.Drawing.ColorTranslator]::FromHtml('#F3F4DC'))
    $g.FillPolygon($light,[System.Drawing.Point[]]@([System.Drawing.Point]::new(1008,258),[System.Drawing.Point]::new(1080,281),[System.Drawing.Point]::new(1088,294),[System.Drawing.Point]::new(1012,283)))
    $tail = New-Object System.Drawing.Pen ([System.Drawing.ColorTranslator]::FromHtml('#F08A72')),12
    $g.DrawLine($tail,102,277,138,267)
    $g.DrawLine($pillar,496,255,524,255)
    $g.DrawLine($pillar,680,255,706,255)
    $g.FillEllipse($glass,802,212,37,18)
    $bitmap.Save((Join-Path $assetRoot ('car-' + $variant.Name + '.png')),[System.Drawing.Imaging.ImageFormat]::Png)
    $g.Dispose(); $bitmap.Dispose(); $shadow.Dispose(); $body.Dispose(); $brush.Dispose(); $window.Dispose(); $glass.Dispose(); $reflection.Dispose(); $pillar.Dispose(); $seam.Dispose(); $trim.Dispose(); $shine.Dispose(); $light.Dispose(); $tail.Dispose()
}
