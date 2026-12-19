import StringDemo from './components/StringDemo';
import NumberDemo from './components/NumberDemo';
import BooleanDemo from './components/BooleanDemo';
import ArrayDemo from './components/ArrayDemo';
import ObjectDemo from './components/ObjectDemo';
import DateDemo from './components/DateDemo';
import FunctionDemo from './components/FunctionDemo';
import NullUndefinedDemo from './components/NullUndefinedDemo';
import { APP_TITLE, VERSION } from './data/mockData';

export default function App() {
  return (
    <div className="app">
      <h1>
        {APP_TITLE} v{VERSION}
      </h1>
      <StringDemo />
      <NumberDemo />
      <BooleanDemo />
      <ArrayDemo />
      <ObjectDemo />
      <DateDemo />
      <FunctionDemo />
      <NullUndefinedDemo />
    </div>
  );
}
