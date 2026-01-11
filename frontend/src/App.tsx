import ActionPanel from "./components/actions/ActionPanel";
import Header from "./components/layouts/Header";
import PipelineToolbar from "./components/toolbar/PipelineToolbar";
import PipelineUI from "./components/ui/PipelineUI";
import Footer from "./components/layouts/Footer";

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 ">
      <Header />

      <main className="w-full px-4 md:px-5 lg:px-10 xl:px-20 py-8">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
          <PipelineToolbar />
          <div className="p-6">
            <PipelineUI />
          </div>
          <ActionPanel />
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default App;
