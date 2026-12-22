import React from 'react';
import Admonition from '@theme/Admonition';
import Content from '@theme-original/DocItem/Content';

// This guide is a draft. The banner is added above every page here, rather than
// written into each file, so it can be removed in one place once the
// Steering Committee has approved the guide.
export default function ContentWrapper(props) {
  return (
    <>
      <Admonition type="caution" title="Draft for review">
        This guide is awaiting Steering Committee review. Items marked <strong>TO CONFIRM</strong> are not yet agreed.
      </Admonition>
      <Content {...props} />
    </>
  );
}
