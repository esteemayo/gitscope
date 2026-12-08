'use client';

import { signIn } from 'next-auth/react';
import { useState } from 'react';
import { ArrowLeft, Check, LockKeyhole, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

import Spinner from '../ui/Spinner';
import GitHubLogoIcon from '../icons/GitHubLogoIcon';

import { AuthModalProps } from '@/types/auth/auth.modal.type';
import '../../styles/components/auth/AuthModal.scss';

const containerVariants = {
  animate: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  initial: {
    opacity: 0,
    y: 10,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.25,
    },
  },
};

const AuthModal = ({
  title,
  description,
  features,
  icon: Icon,
  onBack,
}: AuthModalProps) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleSignIn = async () => {
    setIsLoading(true);

    try {
      await signIn('github', {
        callbackUrl: window.location.href,
      });
    } catch (err: unknown) {
      setIsLoading(false);
      console.log('GitHub authentication failed:', err);
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial='initial'
      animate='animate'
      className='auth-modal'
    >
      <div className='auth-modal__container'>
        <motion.div variants={itemVariants} className='auth-modal__icon'>
          {Icon ? (
            <Icon
              size={24}
              strokeWidth={1.8}
              role='img'
              aria-hidden='true'
              focusable='false'
            />
          ) : (
            <LockKeyhole
              size={24}
              strokeWidth={1.8}
              role='img'
              aria-hidden='true'
              focusable='false'
            />
          )}
        </motion.div>

        <div className='auth-modal__content'>
          <motion.span
            variants={itemVariants}
            className='auth-modal__content--eyebrow'
          >
            GitScope access
          </motion.span>

          <motion.h2
            variants={itemVariants}
            className='auth-modal__content--heading'
          >
            {title}
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className='auth-modal__content--description'
          >
            {description}
          </motion.p>
        </div>

        {features?.length ? (
          <motion.div variants={itemVariants} className='auth-modal__features'>
            <span className='auth-modal__features--heading'>
              What you&apos;ll get access to
            </span>

            <div className='auth-modal__features--list'>
              {features?.map((feature) => (
                <motion.div
                  key={feature}
                  variants={itemVariants}
                  className='auth-modal__features--item'
                >
                  <div className='auth-modal__features--check'>
                    <Check
                      size={12}
                      strokeWidth={1.8}
                      role='img'
                      aria-hidden='true'
                      focusable='false'
                    />
                  </div>

                  <span>{feature}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ) : null}

        <motion.div variants={itemVariants} className='auth-modal__footer'>
          <div className='auth-modal__actions'>
            <motion.button
              type='button'
              variants={itemVariants}
              onClick={handleSignIn}
              disabled={isLoading}
              className='auth-modal__actions--signin'
              aria-disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Spinner size='md' variant='white' />

                  <span>Connecting to GitHub...</span>
                </>
              ) : (
                <>
                  <GitHubLogoIcon />

                  <span>Continue with GitHub</span>
                </>
              )}
            </motion.button>

            <div className='auth-modal__actions--security'>
              <ShieldCheck
                size={15}
                strokeWidth={1.8}
                role='img'
                aria-hidden='true'
                focusable='false'
              />

              <span>Secure sign-in powered by GitHub OAuth</span>
            </div>

            {onBack && (
              <motion.button
                type='button'
                variants={itemVariants}
                onClick={onBack}
                className='auth-modal__actions--back'
              >
                <ArrowLeft
                  size={15}
                  strokeWidth={1.8}
                  role='img'
                  aria-hidden='true'
                  focusable='false'
                />

                <span>Go Back</span>
              </motion.button>
            )}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default AuthModal;
