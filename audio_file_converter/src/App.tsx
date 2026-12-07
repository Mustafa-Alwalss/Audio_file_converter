import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import FormCom from "./components/Form/FormComp";
import useTranslation from "./hooks/useTranslation";

export default function App() {
  const { i18n } = useTranslation();
  const baseFont = i18n.language === "ar" ? "font-arabic" : "font-body";

  return (
    <div
      className={`min-h-screen flex flex-col justify-between bg-dark-surface text-dark-on-surface antialiased ${baseFont}`}
    >
      <Header />
      <main className="flex-1 flex items-center justify-center px-gutter-md py-gutter-lg">
        <FormCom />
      </main>
      <Footer />
    </div>
  );
}
