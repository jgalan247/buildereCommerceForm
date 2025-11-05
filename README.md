# eCommerce Requirements Form Builder

A Next.js application that helps gather requirements for eCommerce website development through two specialized forms: one for customers and one for developers.

## Overview

This tool provides an intuitive way to collect comprehensive requirements for building eCommerce websites. It features two different forms tailored to different audiences:

### Customer Form
- **Target Audience:** Business owners, clients, non-technical stakeholders
- **Purpose:** Gather high-level requirements in user-friendly language
- **Features:** Simplified questions, no technical jargon, focus on business needs

### Developer Form
- **Target Audience:** Developers, technical teams, project managers
- **Purpose:** Collect detailed technical specifications
- **Features:** Comprehensive options for tech stack, integrations, advanced features

## Features

Both forms generate detailed prompts that can be:
- Used with AI tools (ChatGPT, Claude, etc.) to build eCommerce sites
- Shared with development teams as project requirements
- Used as a project specification document

### What the Forms Collect

**Customer Form includes:**
- Business information
- Product types and quantities
- Payment preferences
- Shipping requirements
- Desired features
- Budget and timeline

**Developer Form includes all of the above plus:**
- Payment integration details
- Product configuration (variations, SKU, inventory)
- Shipping zones and methods
- Customer experience features
- Order management settings
- Marketing and sales tools
- Tax and legal requirements
- Complete technical stack preferences (frontend, backend, database)
- Admin panel requirements
- Multi-language support
- Analytics and SEO

## Tech Stack

- **Framework:** Next.js 15
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** React with hooks

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd buildereCommerceForm
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Main page with tab navigation
│   └── globals.css         # Global styles
├── components/
│   ├── CustomerForm.tsx    # User-friendly customer form
│   └── DeveloperForm.tsx   # Technical developer form
├── types/
│   └── ecommerce.ts        # TypeScript type definitions
├── utils/
│   └── promptGenerator.ts  # Prompt generation logic
└── public/                 # Static assets
```

## Usage

1. **Choose Your Form:** Select either the Customer or Developer form based on your needs
2. **Fill Out the Form:** Complete the relevant fields
3. **Generate Prompt:** Click the generate button to create a detailed requirements prompt
4. **Copy & Use:** Copy the generated prompt and use it with AI tools or share with your team

## Form Validation

- Required fields are marked with an asterisk (*)
- The form will validate input before generating the prompt
- All critical information must be provided to ensure comprehensive requirements

## Generated Prompt Format

The generated prompts are formatted in Markdown and include:
- Project overview
- Detailed requirements by category
- Technical specifications (Developer form)
- Implementation instructions

## Customization

You can easily customize the forms by:
- Editing the form components in `components/`
- Modifying the type definitions in `types/ecommerce.ts`
- Adjusting the prompt generation logic in `utils/promptGenerator.ts`
- Updating styles in `app/globals.css` or component classes

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the MIT License.

## Support

For questions or issues, please open an issue in the repository.

---

Built with ❤️ for streamlining eCommerce development requirements gathering.
