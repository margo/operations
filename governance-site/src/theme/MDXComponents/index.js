import MDXComponents from '@theme-original/MDXComponents';
import {Flow, Facts, Cards, Pricing, Decision, Summary, SignAreas} from '@site/src/components/Visual';
import Leaders from '@site/src/components/Leaders';
import JoinLinks from '@site/src/components/JoinLinks';
import A from '@site/src/components/MDXA';
import PageMap from '@site/src/components/PageMap';

// Make the visual components available on every page without imports.
export default {...MDXComponents, a: A, Flow, Facts, Cards, Pricing, Decision, Summary, Leaders, JoinLinks, PageMap, SignAreas};
