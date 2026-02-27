import { Container, Row, Col, ListGroup, Image } from 'react-bootstrap'

export default function Footer() {
  const footerLinks = [
    { href: "/dashboard", label: "Dashboard" },
    { href: "/login", label: "Log in" },
    { href: "/register", label: "Register" },
  ];

  const footerLinks2 = [
    { href: "mailto:", address: "info@trackly.com", label: "Mail:" },
    { href: "mailto:", address: "support@trackly.com", label: "Support:" },
  ];

  return (
    <>
      <footer className="bg-dark-subtle fs-5 my-3 p-3 rounded-5 w-75 mx-auto">
        <Container fluid>
          <Row className="w-100">
            <Col xs={12} md={6} xl={5}>
              <Image src="/assets/images/trackly-logo.svg" alt="Trackly Logo" width={200} height={50} />
              <p className="mt-2 text-muted">Trackly is a full-stack application tracker for internships and jobs with future analytics insights.</p>
            </Col>
            <Col xs={12} md={6} xl={3}>
              <h3>Navigation</h3>
              <ListGroup variant="flush" className="">
                {footerLinks.map((link, index) => (
                  <ListGroup.Item key={index} className="bg-dark-subtle border-0 p-0">
                    <a href={link.href} className="text-decoration-none">
                      <span className="text-primary">•</span>{" "}
                      <span className="text-muted">{link.label}</span>
                    </a>
                  </ListGroup.Item>
                ))}
              </ListGroup>
            </Col>
            <Col xs={12} md={6} xl={4}>
              <h3>Contact</h3>
              <ListGroup variant="flush" className="">
                {footerLinks2.map((link, index) => (
                  <ListGroup.Item key={index} className="bg-dark-subtle border-0 p-0">
                    <a href={`${link.href} ${link.address}`} className="text-decoration-none text-muted">{link.label} {link.address}</a>
                  </ListGroup.Item>
                ))}
              </ListGroup>
            </Col>
          </Row>
        </Container>
      </footer>
    </>
  )
}
