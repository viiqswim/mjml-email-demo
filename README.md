# MJML Demo

Responsive email templates using MJML markup language with export to HTML for AWS SES.

## Overview

MJML is a markup language designed to reduce the pain of coding responsive emails. It uses a semantic syntax that makes writing emails as simple as writing HTML. The framework abstracts the complexity of responsive email development and compiles to table-based HTML compatible with email clients.

This demo includes a welcome email template that compiles to minified HTML output suitable for AWS SES templates.

## Prerequisites

- Node.js >= 18
- npm or yarn

## Installation

```bash
cd mjml-demo
npm install
```

## Usage

Edit the MJML template at `templates/welcome.mjml`:

```xml
<mjml>
  <mj-body background-color="#f4f4f4">
    <mj-section background-color="#ffffff" padding="20px">
      <mj-column>
        <mj-text font-size="24px" color="#333333" font-weight="bold">
          Welcome to Our Platform!
        </mj-text>
        <mj-button background-color="#007bff" color="#ffffff" href="{{actionUrl}}">
          Get Started
        </mj-button>
      </mj-column>
    </mj-section>
  </mj-body>
</mjml>
```

### Available MJML Components

- `mj-text` - Text content with formatting
- `mj-button` - Call-to-action buttons
- `mj-image` - Responsive images
- `mj-section` - Full-width container
- `mj-column` - Column layout (responsive)
- `mj-divider` - Horizontal dividers
- `mj-spacer` - Vertical spacing
- `mj-social` - Social media links

Full component reference: https://mjml.io/documentation/

### Template Variables

Use double curly braces for dynamic content:

```xml
<mj-text>Hello {{firstName}}!</mj-text>
<mj-button href="{{confirmationUrl}}">Confirm Email</mj-button>
```

Variables are replaced at send time by AWS SES.

## Export

Convert MJML to HTML:

```bash
npm run export
```

Output is written to `output/welcome.html`. The export script (`scripts/export.js`) uses minification to reduce file size:

```javascript
{
  minify: true,
  minifyOptions: {
    minifyCSS: true
  }
}
```

Check the output size:

```bash
ls -lh output/welcome.html
```

The welcome template generates approximately 4.6 KB of HTML.

## AWS SES Upload

### Console Upload

1. Open AWS SES Console
2. Navigate to **Email Templates**
3. Click **Create Template**
4. Enter template name (e.g., `welcome-email`)
5. Copy/paste contents from `output/welcome.html` into HTML part
6. Define template variables (e.g., `firstName`, `actionUrl`)
7. Click **Create Template**

### CLI Upload

```bash
aws sesv2 create-email-template \
  --template-name welcome-email \
  --template-content Subject="Welcome to Our Platform",Html="$(cat output/welcome.html)"
```

### Testing

Send a test email:

```bash
aws sesv2 send-email \
  --from-email-address no-reply@example.com \
  --destination ToAddresses=test@example.com \
  --content Template={TemplateName=welcome-email,TemplateData='{"firstName":"John","actionUrl":"https://example.com/get-started"}'}
```

## Project Structure

```
mjml-demo/
├── templates/
│   └── welcome.mjml       # MJML source template
├── scripts/
│   └── export.js          # Export script (ES module)
├── output/
│   └── welcome.html       # Generated HTML (4.6 KB)
├── package.json           # Dependencies (mjml 4.18.0)
└── README.md
```

## Limitations

### AWS SES Template Size Limit

AWS SES has a **40 KB limit** for email templates. The MJML framework compiles to table-based HTML, which can grow quickly with complex layouts.

**Current template size**: ~4.6 KB (plenty of headroom)

**Size optimization tips**:
- Enable minification (already configured)
- Minimize inline styles where possible
- Avoid deeply nested sections
- Use external images (don't embed base64)
- Limit color variations
- Reuse component styles

**Monitor template size**:

```bash
npm run export
stat -f%z output/welcome.html  # macOS
# or
stat -c%s output/welcome.html  # Linux
```

If your template exceeds 30 KB, consider splitting into multiple templates or simplifying the design.

### Table-Based Layout

MJML compiles to table-based HTML for maximum email client compatibility. This means:

- Larger file sizes than modern CSS layouts
- Limited to email-safe CSS properties
- Some modern CSS features won't work (flexbox, grid, etc.)
- Consistent rendering across email clients (including Outlook)

This tradeoff ensures your emails look correct in all major email clients, but at the cost of larger HTML output.

## Troubleshooting

**MJML compilation errors**:

```bash
npm run export
```

Errors are logged with line numbers. Common issues:
- Unclosed tags
- Invalid component nesting
- Missing required attributes

**Template size exceeds 40 KB**:
1. Check for unnecessary nesting
2. Simplify color schemes
3. Remove unused components
4. Consider splitting into multiple templates

**AWS SES upload fails**:
- Verify template size is under 40 KB
- Check IAM permissions for SES
- Validate template variables match usage

## Resources

- [MJML Documentation](https://mjml.io/documentation/)
- [MJML Try It Live](https://mjml.io/try-it-live)
- [AWS SES Templates](https://docs.aws.amazon.com/ses/latest/dg/send-personalized-email-api.html)
- [Email Client CSS Support](https://www.caniemail.com/)
