import { Container, Row, Col, Image } from 'react-bootstrap'
import { CardFeature } from '@/components'

export const metadata = {
  title: "Trackly - Application Tracking Dashboard",
  description: "Trackly is a full-stack application tracker for internships and jobs with future analytics insights.",
  keywords: [
    "application tracker",
    "job application tracker",
    "internship tracker",
    "career dashboard",
    "application analytics",
    "Next.js app",
    "portfolio project"
  ],
};

export default function Home() {
  return (
    <>
      <div className="w-75 mx-auto">
        <section className="intro">
          <Container fluid>
            <Row className="w-100 pt-5 mt-5">
              <Col xs={12} md={6}>
                <h2>Trackly - Application Tracking Dashboard</h2>
                <p className="text-muted fst-italic fs-6 my-2">"From chaotic spreadsheets to clear overview"</p>
                <p className="m-0">Trackly helps you organize and track your internships and job applications without losing track.</p>
              </Col>
              <Col xs={12} md={6} className="d-flex justify-content-center">
                <Image src="/assets/images/trackly-dashboard-preview.png" alt="Trackly Dashboard Preview" width={500} height={300} className="img-fluid rounded-5 shadow" />
              </Col>
            </Row>
          </Container>
        </section>
        <section className="features">
          <Container fluid className="mb-5">
            <h2 className="text-center mb-4">Key Features</h2>
            <Row className="w-100">
              <CardFeature />
            </Row>
          </Container>
        </section>
        <section className="process">
          <Container fluid className="mb-5">
            <h2 className="text-center mb-4">How It Works</h2>
            <Row className="w-100">
              <Col xs={12} md={4} className="mb-4">
                <h3>1. Sign Up</h3>
                <p>Create a free account to start tracking your applications and gain insights into your job search process.</p>
              </Col>
              <Col xs={12} md={4} className="mb-4">
                <h3>2. Add Applications</h3>
                <p>Easily add your internship and job applications with customizable fields to keep all your information organized.</p>
              </Col>
              <Col xs={12} md={4} className="mb-4">
                <h3>3. Track Progress</h3>
                <p>Visualize the status of each application, set reminders for deadlines, and never miss an opportunity again.</p>
              </Col>
            </Row>
          </Container>
        </section>
      </div>
    </>
  );
}
