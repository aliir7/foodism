import type {Meta,StoryObj} from '@storybook/react-vite';
import {Wordmark} from './brand';
const meta={title:'Foodism/Foundations/Brand',component:Wordmark,tags:['autodocs'],decorators:[Story=><div className="rounded-2xl bg-brand-purple p-5 text-3xl text-brand-yellow"><Story/></div>]} satisfies Meta<typeof Wordmark>;
export default meta;
export const Default:StoryObj<typeof meta>={};
