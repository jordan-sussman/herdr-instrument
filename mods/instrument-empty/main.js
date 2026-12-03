import { View, div } from "gpui-kit";
import { v_flex } from "gpui-base";
import { theme } from "herdr";

// The sheet when no space is open. instrument-tabs shows it in place of the tab block, because a block
// can't round its corners and a rounded parent would switch off the pane corners.
export default class Empty extends View {
  render() {
    const t = theme();
    return v_flex().size_full().items_center().justify_center().gap(8)
      .child(div().text_size(15).font_semibold().text_color(t.foreground).child("No space open"))
      .child(div().text_size(13).text_color(t.muted).child("A space keeps a folder, its terminals, and its agents together."));
  }
}
