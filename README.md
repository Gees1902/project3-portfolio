# project3-portfolio

# Gloria Page | Cloud Engineering & Security Portfolio

A professional portfolio built with Next.js, TypeScript, and Tailwind CSS to showcase my cloud engineering, cybersecurity, and infrastructure automation work.

This repository is part of **Portfolio Project 3: Next.js Portfolio Site on AWS Amplify**.

## Project Status

- [x] Create a Next.js starter application
- [x] Generate and import the portfolio design from v0
- [x] Install dependencies and start the local development server
- [x] Customize skills and contact information
- [x] Configure a local profile photo path
- [x] Push the project to GitHub
- [ ] Verify the profile photo and final content in the browser
- [ ] Validate the production build
- [ ] Provision AWS Amplify Hosting using AWS CDK
- [ ] Verify automatic deployments from GitHub

## Purpose

Build a centralized platform for presenting technical projects while demonstrating a version-controlled cloud deployment workflow.

The completed solution will use AWS Amplify Hosting to build and deploy portfolio updates from GitHub, reducing manual deployment work.

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js | Application framework |
| TypeScript | Typed application development |
| Tailwind CSS | Styling and responsive layouts |
| v0 | Initial UI generation |
| Git and GitHub | Version control and source hosting |
| AWS Amplify Hosting | Planned build and hosting platform |
| AWS CDK | Planned infrastructure provisioning |

## Portfolio Content

The site highlights skills in:

- AWS cloud engineering and cloud security
- Identity and access management
- Network segmentation and data protection
- Infrastructure as code
- CI/CD and security automation
- Monitoring and threat detection
- Enterprise technology operations

The design uses midnight blue, white, and champagne accents.

## Local Setup

### Prerequisites

- Node.js and npm compatible with the project's Next.js version
- Git
- VS Code or another code editor

### Clone the repository

```bash
git clone https://github.com/Gees1902/project3-portfolio.git
cd project3-portfolio
```

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

If port 3000 is occupied, use the address displayed in the terminal.

### Validate the production build

```bash
npm run build
```

Resolve any build errors before deploying to AWS.

## Project Structure

| Path | Purpose |
|---|---|
| `app/` | Application pages, layout, and global styles |
| `components/` | Reusable interface components |
| `lib/site.ts` | Name, focus areas, contact details, and skills |
| `public/` | Local images and other static assets |
| `package.json` | Dependencies and application scripts |

## Personalization

Update `lib/site.ts` to change the portfolio's skills and contact information.

The profile photo is configured as:

```typescript
photo: '/gloria.png',
```

The corresponding image must exist at:

```text
public/gloria.png
```

Check the site locally after editing text, images, or links.

## Deployment Plan

1. Validate the production build locally.
2. Define the Amplify application and production branch using AWS CDK.
3. Configure access to this GitHub repository.
4. Configure dependency installation and build settings.
5. Deploy the application through Amplify Hosting.
6. Verify the hosted site, images, navigation, and contact links.
7. Push a small content change to confirm automatic deployment.

AWS deployment and CDK configuration are pending. This repository does not yet demonstrate a completed AWS deployment.

## Security Practices

- Keep credentials, tokens, and private environment files out of Git.
- Exclude generated folders such as `node_modules/` and `.next/`.
- Review staged changes before committing.
- Use least-privilege permissions for AWS deployment.
- Enable HTTPS for the hosted site.
- Review dependency findings and keep packages maintained.

## Validation Checklist

- [ ] Homepage displays correctly
- [ ] Profile photo loads
- [ ] Skills and project descriptions are accurate
- [ ] Contact links work
- [ ] Navigation works on desktop and mobile
- [ ] Keyboard navigation and text contrast are reviewed
- [ ] Production build completes successfully
- [ ] AWS deployment completes successfully
- [ ] A GitHub update triggers a successful deployment

## Lessons Learned

- Opening the complete project folder ensures dependencies and configuration files are available.
- The development server provides immediate feedback during customization.
- Git commits save local changes; pushing uploads those commits to GitHub.
- Existing remote changes must be integrated before a rejected push can succeed.
- A successful local preview should be followed by production build validation.

## Connect

- LinkedIn: https://www.linkedin.com/in/gloriapage-cloudsec/
- GitHub: https://github.com/Gees1902
- Email: gloriappage@gmail.com