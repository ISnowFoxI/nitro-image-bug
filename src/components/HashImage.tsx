import React, { useRef } from 'react';
import {
  NitroImage,
  NitroImageProps,
  useImage,
} from 'react-native-nitro-image';
import { RequireType } from 'react-native-nitro-image/lib/typescript/AsyncImageSource';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';

interface Props extends Omit<NitroImageProps, 'image'> {
  url: string;
  localPlaceHolder?: RequireType;
}
const AnimatedNitroImage = Animated.createAnimatedComponent(NitroImage);
const HashImage = ({ url = '', localPlaceHolder, ...props }: Props) => {
  const image = useImage({ url });
  const isMounted = useRef(false);

  return (
    <AnimatedNitroImage
      onLayout={() => (isMounted.current = true)}
      entering={isMounted.current ? FadeIn : undefined}
      exiting={FadeOut}
      resizeMode={image.image ? 'contain' : 'cover'}
      {...props}
      image={image.image || { url: 'https://www.google.com' }}
    />
  );
};

export default HashImage;
