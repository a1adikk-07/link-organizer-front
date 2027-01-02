import { GoogleLogin } from '@react-oauth/google';

const GoogleTestButton = () => {
  const handleSuccess = (response) => {
    console.log('Google ID Token:', response.credential);
  };

  const handleError = () => {
    console.error('Google Login Failed');
  };

  return (
    <div>
      <h3>Google OAuth Test</h3>

      <GoogleLogin
        onSuccess={handleSuccess}
        onError={handleError}
      />
    </div>
  );
};

export default GoogleTestButton;