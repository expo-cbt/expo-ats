'use client';

import SwaggerUI from 'swagger-ui-react';
import 'swagger-ui-react/swagger-ui.css';
import spec from '@/lib/golang/docs/swagger.json';

const swaggerComponents: string[] = ['ModelCollapse', 'Schemes', 'ParameterRow', 'ParamBody'];

if (typeof window !== 'undefined' && process.env.NODE_ENV === 'development') {
  const originalError: typeof console.error = console.error;

  console.error = (...args: unknown[]): void => {
    const message: string = args.map(String).join(' ');
    const isSwaggerWarning: boolean =
      message.includes('UNSAFE_component') &&
      swaggerComponents.some((name) => message.includes(name));

    if (!isSwaggerWarning) originalError(...args);
  };
}

export default function SwaggerPage() {
  return <SwaggerUI spec={spec} />;
}