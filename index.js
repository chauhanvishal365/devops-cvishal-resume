// index.js

const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files (CSS, images, etc.) from public folder
app.use(express.static(path.join(__dirname, 'public')));

// Resume homepage
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Vishal Chauhan - Resume</title>
      <style>
        body { font-family: Arial, sans-serif; margin: 0; padding: 20px; background:#f6f6f6; }
        .container { max-width: 800px; margin: auto; background:#fff; padding: 30px; border-radius: 12px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
        h1 { margin-bottom: 5px; }
        h2 { margin-top: 30px; color:#444; }
        .section { margin-bottom: 20px; }
        .title { font-size: 20px; font-weight: bold; }
        ul { padding-left: 18px; }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>Vishal Kumar Chauhan</h1>
        <p>Cloud Engineer | DevOps Specialist | Backend Developer</p>

        <div class="section">
          <h2>Professional Summary</h2>
          <p>Results-driven Cloud Engineer with 3+ years of experience architecting and orchestrating scalable AWS infrastructure. Skilled in IaC, CI/CD, serverless systems, and microservices.</p>
        </div>

        <div class="section">
          <h2>Skills</h2>
          <ul>
            <li>AWS (EC2, Lambda, RDS, S3, VPC)</li>
            <li>DevOps Tools (Terraform, Docker, Kubernetes, Jenkins, GitHub Actions)</li>
            <li>Backend Development (Node.js, Python)</li>
            <li>Monitoring (CloudWatch, Prometheus, Grafana)</li>
          </ul>
        </div>

        <div class="section">
          <h2>Experience</h2>
          <p><b>Cloud Engineer — XYZ Company</b></p>
          <ul>
            <li>Designed and deployed scalable cloud architectures using AWS.</li>
            <li>Implemented CI/CD pipelines using Terraform and Jenkins.</li>
            <li>Automated serverless workflows and optimized cloud costs.</li>
          </ul>
        </div>

        <div class="section">
          <h2>Projects</h2>
          <ul>
            <li>Infra automation using Terraform</li>
            <li>Serverless API with AWS Lambda + API Gateway</li>
            <li>Full CI/CD pipeline on Jenkins</li>
          </ul>
        </div>

        <div class="section">
          <h2>Contact</h2>
          <p>Email: hidden for privacy</p>
          <p>Phone: hidden for privacy</p>
        </div>
      </div>
    </body>
    </html>
  `);
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));

