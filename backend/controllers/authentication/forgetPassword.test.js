const forgotPassword = require('./forgetPassword');
const User_Auth_Model = require('../../models/user_Auth_Model');
const EmailPasswordReset = require('../../services/EmailPassword_Reset');
const jwt = require('jsonwebtoken');

// Mock dependencies
jest.mock('../../models/user_Auth_Model');
jest.mock('../../services/EmailPassword_Reset');
jest.mock('jsonwebtoken');

describe('Forgot Password Controller', () => {
  let req, res;

  beforeEach(() => {
    jest.clearAllMocks();

    req = {
      body: {}
    };

    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn().mockReturnThis()
    };

    process.env.JWT_SECRET_RESET_PASSWORD = 'test_secret';
    process.env.VITE_FRONTEND_URL = 'http://localhost:3000';
  });

  describe('forgotPassword', () => {
    it('should send password reset link when user exists', async () => {
      // Arrange
      req.body = { email: 'test@example.com' };

      const mockUser = {
        _id: 'user_123',
        email: 'test@example.com',
        password: 'hashed_password_123'
      };

      User_Auth_Model.findOne.mockResolvedValue(mockUser);
      jwt.sign.mockReturnValue('mock_reset_token');
      EmailPasswordReset.mockResolvedValue(true);

      // Act
      await forgotPassword(req, res);

      // Assert
      expect(User_Auth_Model.findOne).toHaveBeenCalledWith({
        email: 'test@example.com'
      });

      expect(jwt.sign).toHaveBeenCalledWith(
        { id: 'user_123' },
        'test_secrethashed_password_123',
        { expiresIn: '5m' }
      );

      expect(EmailPasswordReset).toHaveBeenCalledWith(
        'test@example.com',
        'http://localhost:3000/reset_password?id=user_123&token=mock_reset_token'
      );

      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({
        message: 'Link sent to email. It will expire in 5 minutes.'
      });
    });

    it('should return 400 when email is not provided', async () => {
      // Arrange
      req.body = {};

      // Act
      await forgotPassword(req, res);

      // Assert
      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        message: 'Email is required'
      });
      expect(User_Auth_Model.findOne).not.toHaveBeenCalled();
    });

    it('should return 404 when user not found', async () => {
      // Arrange
      req.body = { email: 'nonexistent@example.com' };

      User_Auth_Model.findOne.mockResolvedValue(null);

      // Act
      await forgotPassword(req, res);

      // Assert
      expect(User_Auth_Model.findOne).toHaveBeenCalledWith({
        email: 'nonexistent@example.com'
      });

      expect(res.status).toHaveBeenCalledWith(404);
      expect(res.json).toHaveBeenCalledWith({
        message: 'User not found'
      });
      expect(jwt.sign).not.toHaveBeenCalled();
    });

    it('should handle email sending errors', async () => {
      // Arrange
      req.body = { email: 'test@example.com' };

      const mockUser = {
        _id: 'user_123',
        email: 'test@example.com',
        password: 'hashed_password_123'
      };

      User_Auth_Model.findOne.mockResolvedValue(mockUser);
      jwt.sign.mockReturnValue('mock_reset_token');
      EmailPasswordReset.mockRejectedValue(new Error('Email service error'));

      // Act
      await forgotPassword(req, res);

      // Assert
      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({
        message: 'Something went wrong'
      });
    });

    it('should handle database errors', async () => {
      // Arrange
      req.body = { email: 'test@example.com' };

      User_Auth_Model.findOne.mockRejectedValue(new Error('Database error'));

      // Act
      await forgotPassword(req, res);

      // Assert
      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({
        message: 'Something went wrong'
      });
    });

    it('should generate correct reset URL with proper token encoding', async () => {
      // Arrange
      req.body = { email: 'user@test.com' };

      const mockUser = {
        _id: 'abc123',
        email: 'user@test.com',
        password: 'pwd_hash'
      };

      User_Auth_Model.findOne.mockResolvedValue(mockUser);
      jwt.sign.mockReturnValue('token_xyz');
      EmailPasswordReset.mockResolvedValue(true);

      // Act
      await forgotPassword(req, res);

      // Assert
      const expectedUrl = 'http://localhost:3000/reset_password?id=abc123&token=token_xyz';
      expect(EmailPasswordReset).toHaveBeenCalledWith('user@test.com', expectedUrl);
    });

    it('should use correct JWT secret combining environment variable and user password', async () => {
      // Arrange
      req.body = { email: 'test@example.com' };

      const mockUser = {
        _id: 'user_123',
        email: 'test@example.com',
        password: 'unique_user_password_hash'
      };

      User_Auth_Model.findOne.mockResolvedValue(mockUser);
      jwt.sign.mockReturnValue('mock_token');
      EmailPasswordReset.mockResolvedValue(true);

      // Act
      await forgotPassword(req, res);

      // Assert
      const expectedSecret = 'test_secretunique_user_password_hash';
      expect(jwt.sign).toHaveBeenCalledWith(
        { id: 'user_123' },
        expectedSecret,
        { expiresIn: '5m' }
      );
    });
  });
});
