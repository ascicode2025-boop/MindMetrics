<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Kode OTP - MindMetrics</title>
</head>
<body style="margin:0;padding:0;background-color:#f0fdfa;font-family:'Segoe UI',Arial,sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f0fdfa;padding:40px 0;">
        <tr>
            <td align="center">
                <table width="480" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:24px;box-shadow:0 8px 32px rgba(24,52,88,0.10);overflow:hidden;">
                    {{-- Header --}}
                    <tr>
                        <td style="background:linear-gradient(135deg,#5BBAD1 0%,#398FA7 100%);padding:32px 24px;text-align:center;">
                            <h1 style="margin:0;color:#ffffff;font-size:24px;font-weight:700;letter-spacing:0.5px;">
                                Mind Metrics
                            </h1>
                            <p style="margin:8px 0 0;color:#d4f2f4;font-size:13px;">
                                Kenali Kepribadianmu
                            </p>
                        </td>
                    </tr>

                    {{-- Body --}}
                    <tr>
                        <td style="padding:36px 32px 24px;">
                            <p style="margin:0 0 8px;color:#183458;font-size:16px;font-weight:600;">
                                Halo, {{ $userName }}!
                            </p>
                            <p style="margin:0 0 24px;color:#475569;font-size:14px;line-height:1.6;">
                                @if($type === 'email_verification')
                                    Gunakan kode berikut untuk memverifikasi email kamu:
                                @else
                                    Gunakan kode berikut untuk mereset password kamu:
                                @endif
                            </p>

                            {{-- OTP Code --}}
                            <div style="text-align:center;margin:0 0 24px;">
                                <div style="display:inline-block;background:linear-gradient(135deg,#E6F8F6 0%,#D5F6F6 100%);border:2px dashed #79CADF;border-radius:16px;padding:20px 48px;">
                                    <span style="font-size:36px;font-weight:800;letter-spacing:12px;color:#183458;font-family:'Courier New',monospace;">
                                        {{ $otpCode }}
                                    </span>
                                </div>
                            </div>

                            <p style="margin:0 0 8px;color:#475569;font-size:13px;line-height:1.5;">
                                Kode ini berlaku selama <strong style="color:#398FA7;">10 menit</strong>.
                            </p>
                            <p style="margin:0;color:#94a3b8;font-size:12px;line-height:1.5;">
                                Jika kamu tidak merasa melakukan permintaan ini, abaikan email ini.
                            </p>
                        </td>
                    </tr>

                    {{-- Footer --}}
                    <tr>
                        <td style="background:#f8fffe;padding:20px 32px;border-top:1px solid #e2f5f2;text-align:center;">
                            <p style="margin:0;color:#94a3b8;font-size:11px;">
                                &copy; 2026 MindMetrics by ASCII CODE
                            </p>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
