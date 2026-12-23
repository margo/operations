import React from 'react';
import Admonition from '@theme/Admonition';
import Content from '@theme-original/DocItem/Content';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import StageBar, {PAGE_STAGE} from '@site/src/components/StageBar';

// This guide is a draft. The banner is added above every page here, rather than
// written into each file, so it can be removed in one place once the
// Steering Committee has approved the guide. Pages on the member journey also
// show which stage they belong to.
export default function ContentWrapper(props) {
  const {metadata} = useDoc();
  const stage = PAGE_STAGE[metadata.id];
  return (
    <>
      {stage && <StageBar current={stage} />}
      <Admonition type="caution" title="Draft for review">
        This guide is awaiting Steering Committee review. Items marked <strong>TO CONFIRM</strong> are not yet agreed.
      </Admonition>
      <Content {...props} />
    </>
  );
}
