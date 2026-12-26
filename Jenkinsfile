def runOnAgent(String command) {
    if (isUnix()) {
        sh(script: command)
    } else {
        bat(script: command)
    }
}

pipeline {
    agent any

    options {
        skipDefaultCheckout(true)
        timestamps()
        disableConcurrentBuilds()
        buildDiscarder(logRotator(numToKeepStr: '20'))
        timeout(time: 45, unit: 'MINUTES')
    }

    environment {
        CI = 'true'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install dependencies') {
            steps {
                script {
                    runOnAgent('npm ci')
                    runOnAgent('npx playwright install chromium')
                }
            }
        }

        stage('Planner schema tests') {
            steps {
                script {
                    runOnAgent('npm run test:unit:ci')
                }
            }
        }

        stage('Playwright browser tests') {
            steps {
                script {
                    runOnAgent('npx playwright test --project=chromium')
                }
            }
        }
    }

    post {
        always {
            junit testResults: 'test-results/*.xml,unit-test-results/agent-tests.xml', allowEmptyResults: false
            archiveArtifacts artifacts: 'playwright-report/**,allure-results/**,test-results/**,unit-test-results/agent-tests.xml',
                allowEmptyArchive: true,
                fingerprint: true
        }
    }
}
