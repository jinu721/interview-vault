import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { authApi } from '../services/api';

const VerifyEmail: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const token = searchParams.get('token');
    
    if (!token) {
      setError('Invalid verification link');
      setLoading(false);
      return;
    }

    const verifyEmail = async () => {
      try {
        await authApi.verifyEmail(token);
        setSuccess(true);
      } catch (err: any) {
        setError(err.response?.data?.message || 'Verification failed');
      } finally {
        setLoading(false);
      }
    };

    verifyEmail();
  }, [searchParams]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-primary">
      <div className="max-w-md w-full">
        <div className="card text-center">
          <h1 className="text-2xl font-bold text-primary mb-6">Email Verification</h1>

          {loading && (
            <div>
              <div className="loading mx-auto mb-4"></div>
              <p className="text-secondary">Verifying your email...</p>
            </div>
          )}

          {success && (
            <div>
              <div className="text-success text-4xl mb-4">✓</div>
              <h2 className="text-lg font-semibold mb-2">Email Verified!</h2>
              <p className="text-secondary mb-6">
                Your email has been successfully verified. You can now sign in to your account.
              </p>
              <Link to="/login" className="btn btn-primary">
                Sign In
              </Link>
            </div>
          )}

          {error && (
            <div>
              <div className="text-danger text-4xl mb-4">✗</div>
              <h2 className="text-lg font-semibold mb-2">Verification Failed</h2>
              <p className="text-danger mb-6">{error}</p>
              <Link to="/signup" className="btn btn-primary">
                Sign Up Again
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VerifyEmail;