import type {Preview} from '@storybook/react-vite';
import '../src/styles.css';
const preview: Preview = {tags:['autodocs'],parameters:{layout:'centered'},decorators:[(Story)=>{document.documentElement.dir='rtl';document.documentElement.lang='fa';return Story();}]};
export default preview;
