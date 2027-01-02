import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Row,
  Section,
  Tailwind,
  Text,
} from 'react-email';
import * as React from 'react';

interface VerificationProps {
  username: string;
  otp: string;
}

export default function VerificationEmail({ username, otp }: VerificationProps) {
  return (
    <Html>
      <Head>
        <title>Email Verification for Mystery Messages</title>
      </Head>
      <Preview>Here&apos;s your verification code: {otp}</Preview>
      <Tailwind>
        <Body className="bg-white font-sans">
          <Container className="mx-auto py-12 px-4">
            <Row>
              <Heading as="h2" className="text-xl font-bold text-zinc-900">
                Hello {username},
              </Heading>
              <Text className="text-base text-zinc-700">
                Thank you for registering with Mystery Messages! Please use the
                following OTP to verify your email address:
              </Text>
              <Text className="my-4 rounded-md bg-zinc-100 py-3 text-center text-2xl font-bold tracking-widest text-zinc-900">
                {otp}
              </Text>
              <Text className="text-sm text-zinc-600">
                If you did not request this code, please ignore this email.
              </Text>
            </Row>
            <Section className="mt-6">
              <Button
                className="rounded-md bg-black px-5 py-3 text-sm font-medium text-white"
                href="https://example.com/get-started"
              >
                Get started
              </Button>
            </Section>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
}