import { useNavigate } from 'react-router-dom';
import MainLayout from '../components/layouts/MainLayout';
import BaseButton from '../components/UI/BaseButton';


const NotFoundPage = () => {
  const navigate = useNavigate(); 
  
  const onBackHome = () => {
    navigate('/');
  };

  return (
    <MainLayout>
      <div className="flex flex-col items-center justify-center h-[75vh]">
        <div className="text-center p-8">
          <h1 className="text-9xl font-bold text-red-800">404</h1>
          <h2 className="mt-4 text-3xl font-semibold text-red-700">Not Found Page</h2>
          <p className="mt-2 text-gray-500 max-w-md">
            Sorry, the page you are looking for does not exist. You may have entered an incorrect address or the page has been removed.
          </p>
          <div className="mt-6">
            <BaseButton mode="success" onClick={onBackHome}>
              Back home
            </BaseButton>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default NotFoundPage;
