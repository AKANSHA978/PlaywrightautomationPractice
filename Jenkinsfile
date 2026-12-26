pipeline {
    agent {
        docker {
            image 'mcr.microsoft.com/playwright:v1.66.1-noble'
            args '--ipc=host'
        }
    }

    options {
        skipDefaultCheckout(true)
        timestamps()
        disableConcurrentBuilds()
        buildDiscarder(logRotator(numToKeepStr: '20'))
        timeout(time: 45, unit: 'MINUTES')
    }

    environment {
        CI = 'true'
        BASE_URL = 'https://www.saucedemo.com'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Planner schema tests') {
            steps {
                sh 'npm run test:unit'
            }
        }

        stage('Playwright browser tests') {
            steps {
                sh 'npm test'
            }
        }
    }

    post {
        always {
            junit testResults: 'test-results/junit.xml', allowEmptyResults: true
            archiveArtifacts artifacts: 'playwright-report/**,allure-results/**,test-results/**',
                allowEmptyArchive: true,
                fingerprint: true
        }
    }
}
