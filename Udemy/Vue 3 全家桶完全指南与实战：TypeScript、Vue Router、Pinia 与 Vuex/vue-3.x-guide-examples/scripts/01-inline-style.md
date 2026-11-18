## 示例

好了，在知道如何在 vue 中绑定 style 属性之后，我们来看一下具体的例子。使用我们定义好的 vue.js 项目模板，先打开 index.html 文件，在里边定义定一个 `p` 元素，先用普通的 style 属性设置一下它的样式：

```html
  <p style="color: white; font-size: 16px">这是一个段落</p>
```

可以看到样式生效之后【代码和预览画面左右并排】，我们把它变成动态的属性，这里我们把它直接定义成样式对象，打开 index.js，在 data() 函数返回的属性中，定义一个 `pStyle` 对象，设置 `color` 属性值为 `white`，`font-size` 属性值为 `16`：

```js
  data() {
    return {
      pStyle: {
        color: 'white',
        fontSize: 16
      }
    }
  }
```

之后把这个对象绑定到 p 元素上，打开 index.html，在 style 属性前加上冒号，把它的值改为 pStyle：

```html
  <p style="pStyle">这是一个段落</p>
```

现在，我们还看不出它的好处，我们需要让样式发生变化，那么在 p 元素下边，我们再定义两个按钮，一个用于增加字体大小，一个用于减小字体大小：

```html
<button class="btn increase">A</button>
<button class="btn decrease">a</button>
```

之后给它们添加事件：

 - 每次点击增加字体大小的按钮的时候，对 pStyle 中的 fontSize 属性进行加 1 操作。
 - 每次点击减小字体大小的按钮的时候，进行减 1 操作。
 - 这里为了简单期间，我直接在事件里使用了 JavaScript 表达式的形式。

```html
<button class="btn increase" @click="pStyle.fontSize += 1">A</button>
<button class="btn decrease" @click="pStyle.fontSize -= 1">a</button>
```
