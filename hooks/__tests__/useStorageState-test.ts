import { renderHook, act, waitFor } from '@testing-library/react-native';
import { useStorageState, setStorageItemAsync } from '../useStorageState';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

// Mock localStorage for web tests
const localStorageMock = (() => {
  let store: { [key: string]: string } = {};
  return {
    getItem: jest.fn(key => store[key] || null),
    setItem: jest.fn((key, value) => {
      store[key] = value.toString();
    }),
    removeItem: jest.fn(key => {
      delete store[key];
    }),
    clear: jest.fn(() => {
      store = {};
    }),
  };
})();
Object.defineProperty(global, 'localStorage', { value: localStorageMock });

jest.mock('expo-secure-store');

describe('useStorageState', () => {
  afterEach(() => {
    jest.clearAllMocks();
    localStorageMock.clear();
  });

  describe('setStorageItemAsync', () => {
    it('should set item in localStorage on web', async () => {
      Platform.OS = 'web';
      await setStorageItemAsync('testKey', 'testValue');
      expect(localStorageMock.setItem).toHaveBeenCalledWith('testKey', 'testValue');
    });

    it('should remove item from localStorage on web when value is null', async () => {
      Platform.OS = 'web';
      await setStorageItemAsync('testKey', null);
      expect(localStorageMock.removeItem).toHaveBeenCalledWith('testKey');
    });

    it('should set item in SecureStore on native', async () => {
      Platform.OS = 'ios';
      await setStorageItemAsync('testKey', 'testValue');
      expect(SecureStore.setItemAsync).toHaveBeenCalledWith('testKey', 'testValue');
    });

    it('should remove item from SecureStore on native when value is null', async () => {
      Platform.OS = 'android';
      await setStorageItemAsync('testKey', null);
      expect(SecureStore.deleteItemAsync).toHaveBeenCalledWith('testKey');
    });
  });

  describe('useStorageState hook', () => {
    it('should retrieve data from SecureStore on native', async () => {
      Platform.OS = 'ios';
      (SecureStore.getItemAsync as jest.Mock).mockResolvedValue('storedValue');
      const { result } = renderHook(() => useStorageState('testKey'));

      await waitFor(() => {
        expect(result.current[0]).toEqual([false, 'storedValue']);
      });
    });

    it('should update state and SecureStore on native', async () => {
        Platform.OS = 'android';
        const { result } = renderHook(() => useStorageState('testKey'));

        await waitFor(() => expect(result.current[0][0]).toBe(false));

        act(() => {
            result.current[1]('newValue');
        });

        expect(result.current[0]).toEqual([false, 'newValue']);
        expect(SecureStore.setItemAsync).toHaveBeenCalledWith('testKey', 'newValue');
    });

    it('should retrieve data from localStorage on web', async () => {
        Platform.OS = 'web';
        localStorageMock.setItem('testKey', 'storedValue');
        const { result } = renderHook(() => useStorageState('testKey'));

        await waitFor(() => {
            expect(result.current[0]).toEqual([false, 'storedValue']);
        });
    });

    it('should update state and localStorage on web', async () => {
        Platform.OS = 'web';
        const { result } = renderHook(() => useStorageState('testKey'));

        await waitFor(() => expect(result.current[0][0]).toBe(false));

        act(() => {
            result.current[1]('newValue');
        });

        expect(result.current[0]).toEqual([false, 'newValue']);
        expect(localStorageMock.setItem).toHaveBeenCalledWith('testKey', 'newValue');
    });
  });

  describe('error handling', () => {
    beforeEach(() => {
        jest.spyOn(console, 'error').mockImplementation(() => {});
    });

    afterEach(() => {
        (console.error as jest.Mock).mockRestore();
    });

    it('should log an error when localStorage is unavailable for setStorageItemAsync', async () => {
      Platform.OS = 'web';
      localStorageMock.setItem.mockImplementationOnce(() => {
        throw new Error('Storage Error');
      });
      await setStorageItemAsync('testKey', 'testValue');
      expect(console.error).toHaveBeenCalledWith('Local storage is unavailable:', expect.any(Error));
    });

    it('should log an error when localStorage is unavailable for useStorageState get', async () => {
        Platform.OS = 'web';
        localStorageMock.getItem.mockImplementationOnce(() => {
            throw new Error('Storage Error');
        });
        renderHook(() => useStorageState('testKey'));
        expect(console.error).toHaveBeenCalledWith('Local storage is unavailable:', expect.any(Error));
    });
  });
});