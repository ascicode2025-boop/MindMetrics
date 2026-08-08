<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class OtpMail extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(
        public string $otpCode,
        public string $userName,
        public string $type = 'email_verification'
    ) {}

    public function envelope(): Envelope
    {
        $subject = $this->type === 'email_verification'
            ? 'Kode Verifikasi Email - MindMetrics'
            : 'Kode Reset Password - MindMetrics';

        return new Envelope(subject: $subject);
    }

    public function content(): Content
    {
        return new Content(view: 'emails.otp');
    }
}
