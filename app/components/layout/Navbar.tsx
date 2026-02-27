"use client"

import Link from 'next/link'
import { Navbar as BSNavbar, Nav, Container, Image } from 'react-bootstrap'
import { useAuth } from "@/lib/AuthProvider";
import { BSButton } from '@/components'

export default function Navbar() {
  const { user } = useAuth();

  return (
    <>
      <header className="py-3 d-flex justify-content-center">
        <BSNavbar expand="lg" bg="dark-subtle" variant="dark" className="shadow rounded-5 w-75">
          <Container className="mx-2" fluid>
            <BSNavbar.Brand as={Link} href="/" className="d-flex column-gap-2">
              <Image src="/assets/icons/trackly-icon.svg" alt="Trackly Logo" width={45} height={45} />
              <h4 className="my-auto">
                <span className="text-light">Track</span>
                <span className="text-primary">ly</span>
              </h4>
            </BSNavbar.Brand>

            <BSNavbar.Toggle className="me-1" aria-controls="main-navbar" />

            <BSNavbar.Collapse id="main-navbar" className="d-flex justify-content-end">
              <Nav className="">
                <BSButton href={user ? "/dashboard" : "/login"} variant="outline" border="">Log in</BSButton>
                <div className="vr mx-2" />
                <BSButton href="/register" variant="secondary" border="secondary">Register</BSButton>
              </Nav>
            </BSNavbar.Collapse>
          </Container>
        </BSNavbar>
      </header>
    </>
  )
}
