pipeline {
    agent any

    environment {
        IMAGE_NAME     = 'inventory-api'
        CONTAINER_NAME = 'inventory-api'
        APP_PORT       = '3000'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'node -v && npm -v'
                sh 'npm ci'
            }
        }

        stage('Test') {
            steps {
                sh 'npm test'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t ${IMAGE_NAME}:${BUILD_NUMBER} -t ${IMAGE_NAME}:latest .'
            }
        }

        stage('Deploy') {
            steps {
                sh '''
                    docker rm -f ${CONTAINER_NAME} || true
                    docker run -d --name ${CONTAINER_NAME} --restart unless-stopped \
                        -p ${APP_PORT}:3000 ${IMAGE_NAME}:${BUILD_NUMBER}
                '''
                sh '''
                    for i in 1 2 3 4 5 6 7 8 9 10; do
                        if curl -fs http://localhost:${APP_PORT}/health; then
                            echo ""
                            echo "Deployment verified"
                            exit 0
                        fi
                        sleep 3
                    done
                    echo "Health check failed"
                    exit 1
                '''
            }
        }
    }

    post {
        success {
            echo "Inventory API build #${BUILD_NUMBER} deployed on port ${APP_PORT}"
        }
        failure {
            echo 'Pipeline failed - deployment was blocked'
        }
        always {
            sh 'docker image prune -f || true'
        }
    }
}
