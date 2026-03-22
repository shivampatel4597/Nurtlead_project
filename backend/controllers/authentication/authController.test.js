const AuthenticationController = require('./authController');
const AuthenticationService = require('../../services/authenticationService');

// Mock the AuthenticationService
jest.mock('../../services/authenticationService');

describe('AuthenticationController', () => {
  let req, res;

  beforeEach(() => {
    // Reset mocks before each test
    jest.clearAllMocks();

    // Create mock request and response objects
    req = {
      body: {},
      cookies: {},
      user: { id: '1' }
    };

    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn().mockReturnThis(),
      cookie: jest.fn().mockReturnThis(),
      clearCookie: jest.fn().mockReturnThis(),
      sendStatus: jest.fn().mockReturnThis()
    };

    // Mock environment variable
    process.env.NODE_ENV = 'development';
  });

  describe('loginUser', () => {
    it('should successfully login a user and set cookies', async () => {
      // Arrange
      const mockUser = {
        id: 1,
        email: 'test@example.com',
        role: 'user'
      };

      req.body = {
        email: 'test@example.com',
        password: 'password123'
      };

      const mockLoginResult = {
        accessToken: 'mock_access_token',
        refreshToken: 'mock_refresh_token',
        user_info: mockUser
      };

      AuthenticationService.loginUser.mockResolvedValue(mockLoginResult);

      // Act
      await AuthenticationController.loginUser(req, res);

      // Assert
      expect(AuthenticationService.loginUser).toHaveBeenCalledWith({
        email: 'test@example.com',
        password: 'password123'
      });

      expect(res.cookie).toHaveBeenCalledWith(
        'accessToken',
        'mock_access_token',
        expect.any(Object)
      );

      expect(res.cookie).toHaveBeenCalledWith(
        'refreshToken',
        'mock_refresh_token',
        expect.any(Object)
      );

      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({
        message: 'Login successful',
        user_info: mockUser
      });
    });

    it('should return error when login fails', async () => {
      // Arrange
      req.body = {
        email: 'test@example.com',
        password: 'wrongpassword'
      };

      const error = new Error('Invalid credentials');
      AuthenticationService.loginUser.mockRejectedValue(error);

      // Act
      await AuthenticationController.loginUser(req, res);

      // Assert
      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        message: 'Invalid credentials'
      });
    });

    it('should set secure cookies in production', async () => {
      // Arrange
      process.env.NODE_ENV = 'production';

      req.body = {
        email: 'test@example.com',
        password: 'password123'
      };

      const mockLoginResult = {
        accessToken: 'mock_access_token',
        refreshToken: 'mock_refresh_token',
        user_info: { id: 1, email: 'test@example.com' }
      };

      AuthenticationService.loginUser.mockResolvedValue(mockLoginResult);

      // Act
      await AuthenticationController.loginUser(req, res);

      // Assert
      expect(res.cookie).toHaveBeenCalledWith(
        'accessToken',
        'mock_access_token',
        {
          httpOnly: true,
          secure: true,
          sameSite: 'None',
          maxAge: 15 * 60 * 1000
        }
      );

      expect(res.cookie).toHaveBeenCalledWith(
        'refreshToken',
        'mock_refresh_token',
        {
          httpOnly: true,
          secure: true,
          sameSite: 'None',
          maxAge: 7 * 24 * 60 * 60 * 1000
        }
      );
    });

    it('should set non-secure cookies in development', async () => {
      // Arrange
      process.env.NODE_ENV = 'development';

      req.body = {
        email: 'test@example.com',
        password: 'password123'
      };

      const mockLoginResult = {
        accessToken: 'mock_access_token',
        refreshToken: 'mock_refresh_token',
        user_info: { id: 1, email: 'test@example.com' }
      };

      AuthenticationService.loginUser.mockResolvedValue(mockLoginResult);

      // Act
      await AuthenticationController.loginUser(req, res);

      // Assert
      expect(res.cookie).toHaveBeenCalledWith(
        'accessToken',
        'mock_access_token',
        {
          httpOnly: true,
          secure: false,
          sameSite: 'Lax',
          maxAge: 15 * 60 * 1000
        }
      );
    });
  });

  describe('logoutUser', () => {
    it('should successfully logout a user and clear cookies', async () => {
      // Arrange
      req.user = { id: '1' };
      req.cookies = { refreshToken: 'mock_refresh_token' };

      AuthenticationService.logoutUser.mockResolvedValue(true);

      // Act
      await AuthenticationController.logoutUser(req, res);

      // Assert
      expect(AuthenticationService.logoutUser).toHaveBeenCalledWith({
        userId: 1
      });

      expect(res.clearCookie).toHaveBeenCalledWith(
        'accessToken',
        expect.any(Object)
      );

      expect(res.clearCookie).toHaveBeenCalledWith(
        'refreshToken',
        expect.any(Object)
      );

      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({
        message: 'Logged out successfully'
      });
    });

    it('should return 204 when no refresh token is present', async () => {
      // Arrange
      req.user = { id: '1' };
      req.cookies = {};

      // Act
      await AuthenticationController.logoutUser(req, res);

      // Assert
      expect(res.sendStatus).toHaveBeenCalledWith(204);
      expect(AuthenticationService.logoutUser).not.toHaveBeenCalled();
    });

    it('should handle logout errors gracefully', async () => {
      // Arrange
      req.user = { id: '1' };
      req.cookies = { refreshToken: 'mock_refresh_token' };

      const error = new Error('Database error');
      AuthenticationService.logoutUser.mockRejectedValue(error);

      // Act
      await AuthenticationController.logoutUser(req, res);

      // Assert
      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({
        message: 'Internal Server Error'
      });
    });

    it('should clear cookies with correct security settings in production', async () => {
      // Arrange
      process.env.NODE_ENV = 'production';
      req.user = { id: '1' };
      req.cookies = { refreshToken: 'mock_refresh_token' };

      AuthenticationService.logoutUser.mockResolvedValue(true);

      // Act
      await AuthenticationController.logoutUser(req, res);

      // Assert
      expect(res.clearCookie).toHaveBeenCalledWith('accessToken', {
        httpOnly: true,
        sameSite: 'None',
        secure: true
      });

      expect(res.clearCookie).toHaveBeenCalledWith('refreshToken', {
        httpOnly: true,
        sameSite: 'None',
        secure: true
      });
    });
  });

  describe('refreshPageAuthMe', () => {
    it('should successfully refresh page authentication', async () => {
      // Arrange
      req.user = { id: '1' };

      const mockRefreshResult = {
        user_info: {
          id: 1,
          email: 'test@example.com',
          role: 'user'
        }
      };

      AuthenticationService.refreshPageAuth.mockResolvedValue(mockRefreshResult);

      // Act
      await AuthenticationController.refreshPageAuthMe(req, res);

      // Assert
      expect(AuthenticationService.refreshPageAuth).toHaveBeenCalledWith(1);

      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({
        message: 'Refresh successful',
        user_info: mockRefreshResult.user_info
      });
    });

    it('should handle refresh errors', async () => {
      // Arrange
      req.user = { id: '1' };

      const error = new Error('Invalid user');
      AuthenticationService.refreshPageAuth.mockRejectedValue(error);

      // Act
      await AuthenticationController.refreshPageAuthMe(req, res);

      // Assert
      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        message: 'Invalid user'
      });
    });

    it('should parse userId as integer correctly', async () => {
      // Arrange
      req.user = { id: '123' };

      const mockRefreshResult = {
        user_info: { id: 123, email: 'test@example.com' }
      };

      AuthenticationService.refreshPageAuth.mockResolvedValue(mockRefreshResult);

      // Act
      await AuthenticationController.refreshPageAuthMe(req, res);

      // Assert
      expect(AuthenticationService.refreshPageAuth).toHaveBeenCalledWith(123);
    });
  });

  describe('getNewAccessToken', () => {
    it('should successfully generate a new access token', async () => {
      // Arrange
      req.cookies = { refreshToken: 'mock_refresh_token' };

      const mockTokenResult = {
        newAccessToken: 'new_mock_access_token'
      };

      AuthenticationService.createAccessToken.mockResolvedValue(mockTokenResult);

      // Act
      await AuthenticationController.getNewAccessToken(req, res);

      // Assert
      expect(AuthenticationService.createAccessToken).toHaveBeenCalledWith(
        'mock_refresh_token'
      );

      expect(res.cookie).toHaveBeenCalledWith(
        'accessToken',
        'new_mock_access_token',
        expect.any(Object)
      );

      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({
        message: 'new access token granted',
        accessToken: 'new_mock_access_token'
      });
    });

    it('should handle token generation errors', async () => {
      // Arrange
      req.cookies = { refreshToken: 'invalid_token' };

      const error = new Error('Invalid refresh token');
      AuthenticationService.createAccessToken.mockRejectedValue(error);

      // Act
      await AuthenticationController.getNewAccessToken(req, res);

      // Assert
      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        message: 'Invalid refresh token'
      });
    });

    it('should set secure access token cookie', async () => {
      // Arrange
      req.cookies = { refreshToken: 'mock_refresh_token' };

      const mockTokenResult = {
        newAccessToken: 'new_mock_access_token'
      };

      AuthenticationService.createAccessToken.mockResolvedValue(mockTokenResult);

      // Act
      await AuthenticationController.getNewAccessToken(req, res);

      // Assert
      expect(res.cookie).toHaveBeenCalledWith('accessToken', 'new_mock_access_token', {
        httpOnly: true,
        secure: true,
        sameSite: 'Strict',
        maxAge: 15 * 60 * 1000
      });
    });
  });
});
