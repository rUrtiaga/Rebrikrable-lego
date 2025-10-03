import * as React from 'react';
import renderer from 'react-test-renderer';
import { render, fireEvent } from '@testing-library/react-native';

import { LegoButton } from '../LegoButton';

it(`Lego-Button renders correctly`, () => {
  const tree = renderer.create(<LegoButton title='this is a title' onPress={()=>{}}/>).toJSON();

  expect(tree).toMatchSnapshot();
});

it('calls onPress when pressed', () => {
  const onPressMock = jest.fn();
  const { getByText } = render(<LegoButton title="Press Me" onPress={onPressMock} />);

  fireEvent.press(getByText('Press Me'));

  expect(onPressMock).toHaveBeenCalledTimes(1);
});

it('is disabled when loading', () => {
  const onPressMock = jest.fn();
  const { getByTestId } = render(<LegoButton title="Press Me" onPress={onPressMock} loading />);

  fireEvent.press(getByTestId('lego-button'));

  expect(onPressMock).not.toHaveBeenCalled();
});

it('shows ActivityIndicator when loading', () => {
  const { getByTestId } = render(<LegoButton title="Press Me" onPress={() => {}} loading />);

  expect(getByTestId('activity-indicator')).toBeTruthy();
});
