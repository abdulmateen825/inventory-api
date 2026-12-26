#!/bin/bash
# Installs Docker, Node.js and Jenkins on an Ubuntu EC2 instance
set -e

sudo rm -f /etc/apt/sources.list.d/jenkins.list
sudo apt-get update -y
sudo apt-get install -y ca-certificates curl gnupg fontconfig openjdk-21-jre

# Docker
sudo apt-get install -y docker.io
sudo systemctl enable --now docker
sudo usermod -aG docker ubuntu

# Node.js 22 (used by the Jenkins install/test stages)
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt-get install -y nodejs

# Jenkins
sudo curl -fsSL -o /usr/share/keyrings/jenkins-keyring.asc \
  https://pkg.jenkins.io/debian-stable/jenkins.io-2026.key
echo "deb [signed-by=/usr/share/keyrings/jenkins-keyring.asc] https://pkg.jenkins.io/debian-stable binary/" \
  | sudo tee /etc/apt/sources.list.d/jenkins.list > /dev/null
sudo apt-get update -y
sudo apt-get install -y jenkins

# Allow Jenkins to run Docker commands
sudo usermod -aG docker jenkins
sudo systemctl enable jenkins
sudo systemctl restart jenkins

docker --version
node -v
sudo systemctl is-active docker jenkins
