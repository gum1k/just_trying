
#!/bin/bash

# Install dependencies
pip install -r api/requirements.txt
npm install

# Start development servers with Turbopack
NEXT_TURBO=1 npm run dev
