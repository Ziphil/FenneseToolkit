//

import {Key, useInput} from "ink";
import {ScrollView, ScrollViewRef} from "ink-scroll-view";
import {ReactElement, ReactNode, useRef} from "react";


export const ScrollableBox = function ({
  children
}: {
  children?: ReactNode
}): ReactElement {

  const scrollViewRef = useRef<ScrollViewRef>(null);

  useInput((input, key) => {
    const scrollView = scrollViewRef.current;
    if (scrollView !== null) {
      const delta = getScrollDelta(key, scrollView.getViewportHeight());
      if (delta !== 0) {
        const offset = Math.min(Math.max(scrollView.getScrollOffset() + delta, 0), scrollView.getBottomOffset());
        scrollView.scrollTo(offset);
      }
    }
  });

  return (
    <ScrollView ref={scrollViewRef} flexGrow={1}>
      {children}
    </ScrollView>
  );

};


function getScrollDelta(key: Key, viewportHeight: number): number {
  const pageSize = Math.max(viewportHeight - 1, 1);
  if (key.upArrow) {
    return -1;
  } else if (key.downArrow) {
    return 1;
  } else if (key.pageUp) {
    return -pageSize;
  } else if (key.pageDown) {
    return pageSize;
  } else if (key.home) {
    return -Infinity;
  } else if (key.end) {
    return Infinity;
  } else {
    return 0;
  }
}
