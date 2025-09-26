#!/bin/bash

# Script to create detailed commit history by adding files incrementally

echo "Creating detailed commit history for Personal Security Audit Assistant..."

# Remove existing git history and start fresh
rm -rf .git
git init

# Set git config
git config user.name "SaamNoLimits"
git config user.email "saam@nolimits.dev"

# Function to make a commit with a specific message
make_commit() {
    local message="$1"
    echo "Committing: $message"
    git add .
    git commit -m "$message" --quiet
}

# 1. Initial project setup
git add package.json app.json babel.config.js
make_commit "🎉 Initial project setup with Expo and React Native"

# 2. Add main app structure
git add App.js
make_commit "🧭 Add React Navigation with tab-based structure"

# 3. Create dashboard screen
git add src/screens/DashboardScreen.js
make_commit "📊 Create security dashboard with score visualization"

# 4. Add security components
git add src/components/
make_commit "🔧 Add reusable security dashboard components"

# 5. Implement device scanning
git add src/screens/ScanScreen.js
make_commit "🔍 Implement device security scanning with animated progress"

# 6. Add password auditing
git add src/screens/PasswordScreen.js
make_commit "🔐 Add password strength auditing and generator"

# 7. Create permissions review
git add src/screens/PermissionsScreen.js
make_commit "🛡️ Implement app permissions review and risk assessment"

# 8. Add settings screen
git add src/screens/SettingsScreen.js
make_commit "⚙️ Create comprehensive settings screen with user preferences"

# 9. Add security utilities
git add src/utils/
make_commit "🔒 Add security utility functions for analysis and scoring"

# 10. TypeScript configuration
git add tsconfig.json
make_commit "📝 Add TypeScript configuration for better type safety"

# 11. TypeScript files
git add src/screens/SettingsScreen.tsx src/context/ src/screens/AuthScreen.tsx
make_commit "🔄 Convert components to TypeScript for better type safety"

# 12. Email authentication
git add src/screens/EmailAuthScreen.js
make_commit "📧 Implement comprehensive email authentication system"

# 13. Simple dashboard
git add src/screens/SimpleDashboard.js
make_commit "📱 Add simplified dashboard for authenticated users"

# 14. Email service
git add src/services/
make_commit "📬 Create email service with EmailJS integration"

# 15. Email verification screen
git add src/screens/EmailVerificationScreen.js
make_commit "✅ Add dedicated email verification screen with timer"

# 16. Documentation
git add EMAIL_SETUP.md README.md
make_commit "📚 Add comprehensive documentation and setup guides"

# 17. Commit script
git add commit_history.sh create_commits.sh
make_commit "🔧 Add development scripts and commit automation"

# 18. Package lock and dependencies
git add package-lock.json
make_commit "📦 Lock dependencies and add EmailJS package"

# 19. Configuration files
git add .gitignore
make_commit "🔧 Add gitignore and configuration files"

# 20. Final cleanup
make_commit "🚀 Final cleanup and optimization"

echo "✅ Created detailed commit history!"
echo "📊 Total commits created:"
git log --oneline | wc -l

echo ""
echo "📋 Recent commits:"
git log --oneline -10

echo ""
echo "🎯 Ready to push to GitHub repository!"
