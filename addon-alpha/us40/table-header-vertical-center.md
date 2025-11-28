# Table Panel Center Header Cells Vertically

## CSS Injection

```css
      .rdg-header-row .rdg-cell {
        align-items: center;
        display: flex;
      }

      .rdg-header-row .rdg-cell button{
        align-items: center;
        align-self: center;
      }

      .rdg-header-row .rdg-cell svg{
        align-items: center;
        align-self: center;
      }
```
## Injection Location

Add the CSS inside the `<style>` tag in:

```
public/views/index.html
```
