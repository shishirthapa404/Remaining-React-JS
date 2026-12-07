
import Logo from "./Components/logo.jsx";
import Form from "./Components/form.jsx";
import Notes from "./Components/Notes.jsx";

const App = () => {
  return (
    <div className="h-screen w-screen bg-gray-800 p-5 flex flex-col">

      {/* Logo Section */}
      <Logo />

      {/* Main Content */}
      <div className="flex md:flex-1 flex-col md:flex-row gap-5 mt-5 h-full">

        {/* Input Section */}
        <div className="w-full h-1/2 md:w-1/2 md:h-full  flex flex-col justify-center items-center order-2 md:order-1">
          <Form />
        </div>

        {/* Notes Section */}
        <div className="w-full h-1/2 md:w-1/2 md:h-full min-h-0 flex flex-col justify-center items-center order-1 md:order-2">
          <Notes />
        </div>

      </div>

    </div>
  );
};

export default App;
