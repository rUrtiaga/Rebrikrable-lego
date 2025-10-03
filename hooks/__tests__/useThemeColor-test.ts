import { renderHook } from '@testing-library/react-native';
import { useThemeColor } from '../useThemeColor';
import { useColorScheme } from 'react-native';
import { Colors } from '@/constants/Colors';

jest.mock('react-native', () => {
    const rn = jest.requireActual('react-native');
    return Object.setPrototypeOf(
        {
            useColorScheme: jest.fn(),
        },
        rn
    );
});

describe('useThemeColor', () => {
    const mockedUseColorScheme = useColorScheme as jest.Mock;

    afterEach(() => {
        mockedUseColorScheme.mockRestore();
    });

    it('returns light color when theme is light', () => {
        mockedUseColorScheme.mockReturnValue('light');
        const { result } = renderHook(() => useThemeColor({}, 'text'));
        expect(result.current).toBe(Colors.light.text);
    });

    it('returns dark color when theme is dark', () => {
        mockedUseColorScheme.mockReturnValue('dark');
        const { result } = renderHook(() => useThemeColor({}, 'text'));
        expect(result.current).toBe(Colors.dark.text);
    });

    it('returns color from props if provided for light theme', () => {
        mockedUseColorScheme.mockReturnValue('light');
        const { result } = renderHook(() => useThemeColor({ light: 'red' }, 'text'));
        expect(result.current).toBe('red');
    });

    it('returns color from props if provided for dark theme', () => {
        mockedUseColorScheme.mockReturnValue('dark');
        const { result } = renderHook(() => useThemeColor({ dark: 'blue' }, 'text'));
        expect(result.current).toBe('blue');
    });

    it('returns default theme color if props for current theme are not provided', () => {
        mockedUseColorScheme.mockReturnValue('dark');
        const { result } = renderHook(() => useThemeColor({ light: 'red' }, 'text'));
        expect(result.current).toBe(Colors.dark.text);
    });
});