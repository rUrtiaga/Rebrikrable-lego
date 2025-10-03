import * as React from 'react';
import renderer from 'react-test-renderer';
import { render, fireEvent } from '@testing-library/react-native';
import LogoTextInput from '../LogoTextInput';

it('renders correctly', () => {
  const tree = renderer.create(<LogoTextInput placeholder="Enter text" />).toJSON();
  expect(tree).toMatchSnapshot();
});

it('calls onChangeText when text is changed', () => {
  const onChangeTextMock = jest.fn();
  const { getByPlaceholderText } = render(
    <LogoTextInput placeholder="Enter text" onChangeText={onChangeTextMock} />
  );

  fireEvent.changeText(getByPlaceholderText('Enter text'), 'Hello');

  expect(onChangeTextMock).toHaveBeenCalledWith('Hello');
});

it('displays the correct placeholder', () => {
  const { getByPlaceholderText } = render(<LogoTextInput placeholder="Test Placeholder" />);
  expect(getByPlaceholderText('Test Placeholder')).toBeTruthy();
});