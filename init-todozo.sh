#!/bin/bash

# Todozo Monorepo Initialization Script
# This script sets up the complete development environment for Todozo

set -e  # Exit on any error

echo "🚀 Initializing Todozo Monorepo..."
echo ""

# Color codes for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_success() {
    echo -e "${GREEN}✓${NC} $1"
}

print_error() {
    echo -e "${RED}✗${NC} $1"
}

print_info() {
    echo -e "${BLUE}ℹ${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}⚠${NC} $1"
}

# Check prerequisites
check_prerequisites() {
    print_info "Checking prerequisites..."
    
    # Check Node.js
    if ! command -v node &> /dev/null; then
        print_error "Node.js is not installed. Please install Node.js >= 18.0.0"
        exit 1
    fi
    
    NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
    if [ "$NODE_VERSION" -lt 18 ]; then
        print_error "Node.js version must be >= 18.0.0 (current: $(node -v))"
        exit 1
    fi
    print_success "Node.js $(node -v) found"
    
    # Check pnpm
    if ! command -v pnpm &> /dev/null; then
        print_warning "pnpm is not installed. Installing pnpm..."
        npm install -g pnpm
    fi
    print_success "pnpm $(pnpm -v) found"
    
    # Check Git
    if ! command -v git &> /dev/null; then
        print_error "Git is not installed. Please install Git"
        exit 1
    fi
    print_success "Git $(git --version | cut -d' ' -f3) found"
    
    echo ""
}

# Install dependencies
install_dependencies() {
    print_info "Installing dependencies..."
    
    if pnpm install; then
        print_success "Dependencies installed successfully"
    else
        print_error "Failed to install dependencies"
        exit 1
    fi
    
    echo ""
}

# Setup environment files
setup_environment() {
    print_info "Setting up environment files..."
    
    if [ ! -f .env ]; then
        cp .env.example .env
        print_success "Created .env file from .env.example"
        print_warning "⚠️  Please edit .env with your actual configuration values"
    else
        print_warning ".env file already exists, skipping"
    fi
    
    echo ""
}

# Setup database
setup_database() {
    print_info "Setting up database..."
    
    if [ -z "$DATABASE_URL" ]; then
        print_warning "DATABASE_URL not set in environment"
        print_info "Skipping database migration. Run 'cd backend && pnpm prisma:migrate' after configuring DATABASE_URL"
    else
        print_info "Generating Prisma client..."
        cd backend
        pnpm prisma:generate
        
        print_info "Running database migrations..."
        if pnpm prisma:migrate; then
            print_success "Database migrations completed"
        else
            print_warning "Database migrations failed. You may need to run them manually"
        fi
        cd ..
    fi
    
    echo ""
}

# Build packages
build_packages() {
    print_info "Building shared packages..."
    
    cd packages/common
    if pnpm build; then
        print_success "Built @todozo/common package"
    else
        print_warning "Failed to build @todozo/common"
    fi
    cd ../..
    
    cd packages/ui
    if pnpm build; then
        print_success "Built @todozo/ui package"
    else
        print_warning "Failed to build @todozo/ui"
    fi
    cd ../..
    
    echo ""
}

# Initialize Git
initialize_git() {
    print_info "Initializing Git repository..."
    
    if [ -d .git ]; then
        print_warning "Git repository already initialized"
    else
        git init
        print_success "Initialized Git repository"
        
        # Create branches
        git checkout -b main
        print_success "Created 'main' branch"
        
        git checkout -b dev
        print_success "Created 'dev' branch"
        
        git checkout -b staging
        print_success "Created 'staging' branch"
        
        git checkout main
        
        # Initial commit
        git add .
        git commit -m "Initial commit: Todozo monorepo scaffold

- Setup Next.js web app with Tailwind CSS and i18n
- Setup Expo mobile app with i18n
- Setup Express backend with Prisma and TypeScript
- Create shared packages (ui and common)
- Configure GitHub Actions CI/CD
- Add comprehensive documentation"
        
        print_success "Created initial commit"
    fi
    
    echo ""
}

# Print next steps
print_next_steps() {
    echo ""
    echo -e "${GREEN}╔════════════════════════════════════════════════════════╗${NC}"
    echo -e "${GREEN}║                                                        ║${NC}"
    echo -e "${GREEN}║  ✨ Todozo Monorepo Setup Complete! ✨                ║${NC}"
    echo -e "${GREEN}║                                                        ║${NC}"
    echo -e "${GREEN}╚════════════════════════════════════════════════════════╝${NC}"
    echo ""
    echo -e "${BLUE}Next Steps:${NC}"
    echo ""
    echo "1. Configure your environment:"
    echo "   ${YELLOW}nano .env${NC}  # Edit with your actual values"
    echo ""
    echo "2. Setup your database (if using Railway):"
    echo "   - Visit https://railway.app"
    echo "   - Create a PostgreSQL database"
    echo "   - Copy the DATABASE_URL to your .env file"
    echo "   - Run: ${YELLOW}cd backend && pnpm prisma:migrate${NC}"
    echo ""
    echo "3. Start development servers:"
    echo "   ${YELLOW}pnpm dev${NC}  # Starts both backend and web"
    echo ""
    echo "   Or run individually:"
    echo "   ${YELLOW}pnpm dev:backend${NC}  # http://localhost:4000"
    echo "   ${YELLOW}pnpm dev:web${NC}      # http://localhost:3000"
    echo "   ${YELLOW}pnpm dev:mobile${NC}   # Expo DevTools"
    echo ""
    echo "4. Access your applications:"
    echo "   - Web App: ${BLUE}http://localhost:3000${NC}"
    echo "   - API: ${BLUE}http://localhost:4000/api/health${NC}"
    echo "   - Prisma Studio: ${YELLOW}cd backend && pnpm prisma:studio${NC}"
    echo ""
    echo "5. Setup GitHub repository:"
    echo "   - Create a new repository on GitHub"
    echo "   - ${YELLOW}git remote add origin <your-repo-url>${NC}"
    echo "   - ${YELLOW}git push -u origin main${NC}"
    echo "   - ${YELLOW}git push origin dev staging${NC}"
    echo ""
    echo "📚 Documentation:"
    echo "   - Quick Start: ${BLUE}SETUP.md${NC}"
    echo "   - Manual Setup: ${BLUE}MANUAL_SETUP.md${NC}"
    echo "   - Architecture: ${BLUE}README.md${NC}"
    echo "   - Specifications: ${BLUE}docs/CahierDesCharges.md${NC}"
    echo "   - Backlog: ${BLUE}docs/Backlog_GitHub.md${NC}"
    echo ""
    echo -e "${GREEN}Happy coding! 🎉${NC}"
    echo ""
}

# Main execution
main() {
    echo "════════════════════════════════════════════════════════"
    echo "  Todozo Monorepo Initialization Script"
    echo "════════════════════════════════════════════════════════"
    echo ""
    
    check_prerequisites
    install_dependencies
    setup_environment
    build_packages
    setup_database
    initialize_git
    print_next_steps
}

# Run main function
main

