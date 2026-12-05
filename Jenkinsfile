pipeline {
    agent any
    tools {
        maven 'Maven3'
    }
    options {
        timestamps()
        timeout(time: 15, unit: 'MINUTES')
        buildDiscarder(logRotator(numToKeepStr: '10'))
    }
    stages {
        stage('Build') {
            steps {
                echo 'Building the application...'
                sh 'mvn -B clean package -DskipTests'
            }
        }
        stage('Test') {
            steps {
                echo 'Running tests...'
                sh 'mvn -B test'
            }
            post {
                always {
                    junit testResults: 'target/surefire-reports/TEST-*.xml',
                    allowEmptyResults: true
                }
            }
        }

        stage('Archive') {
            steps {
                echo 'Archiving the application JAR...'
                archiveArtifacts artifacts: 'target/*.jar',
                fingerprint: true
            }
        }
    }
    post {
        success {
            echo 'BUILD SUCCESS'
        }
        failure {
            echo 'BUILD FAILURE'
        }
        cleanup {
            cleanWs()
        }
    }
}