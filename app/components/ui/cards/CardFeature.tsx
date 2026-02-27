import { Card, CardTitle, CardBody, CardText, Col } from 'react-bootstrap'
import { SiGoogleanalytics } from "react-icons/si";
import { GiProgression } from "react-icons/gi";
import { CgNotes } from "react-icons/cg";

export default function CardFeature() {
  const features = [
    {
      icon: <CgNotes size={25} />,
      title: "Organize Your Applications",
      description: "Keep all your internship and job applications in one place with customizable fields and categories."
    },
    {
      icon: <GiProgression size={25} />,
      title: "Track Progress",
      description: "Visualize the status of each application and never miss a deadline again."
    },
    {
      icon: <SiGoogleanalytics size={25} />,
      title: "Future Analytics",
      description: "Gain insights into your application patterns and improve your job search strategy over time."
    }
  ];

  return (
    <>
      {features.map((feature, index) => (
        <Col xs={12} md={6} lg={4} key={index} className="mb-4">
          <Card className="h-100 shadow rounded-3 bg-dark-subtle">
            <CardBody className="">
              <CardTitle className="mb-3 fs-4">
                <span className="text-primary">{feature.icon}</span>{" "}
                <span>{feature.title}</span>
              </CardTitle>
              <CardText>{feature.description}</CardText>
            </CardBody>
          </Card>
        </Col>
      ))}
    </>
  )
}
