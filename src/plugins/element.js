import Vue from 'vue'
import { Button, Form, FormItem, Input, Icon,Message,Container,Header,Aside,Main,Footer, Row,Col, Menu,Submenu,MenuItem,MenuItemGroup,Popover,  Breadcrumb, BreadcrumbItem, Table,TableColumn,Switch,Dialog,Dropdown,DropdownMenu,DropdownItem,Tooltip,Card,Pagination,MessageBox, Select,Option,Tag,Tree,Steps,Step,Tabs,TabPane,Cascader,Upload,CheckboxGroup,Checkbox, Radio,RadioGroup,RadioButton,Image,Drawer } from 'element-ui'

Vue.use(Image)
Vue.use(Drawer)
Vue.use(Dropdown)
Vue.use(DropdownMenu)
Vue.use(DropdownItem)
Vue.use(Button)
Vue.use(Form)
Vue.use(FormItem)
Vue.use(Input)
Vue.use(Icon)
Vue.use(Container)
Vue.use(Header);
Vue.use(Aside);
Vue.use(Main);
Vue.use(Footer);
Vue.use(Row);
Vue.use(Col);
Vue.use(Menu);
Vue.use(Submenu);
Vue.use(MenuItem);
Vue.use(MenuItemGroup);
Vue.use(Breadcrumb);
Vue.use(BreadcrumbItem);
Vue.use(Table);
Vue.use(TableColumn);
Vue.use(Switch);
Vue.use(Dialog);
Vue.use(Tooltip);
Vue.use(Card);
Vue.use(Pagination);
Vue.use(Select);
Vue.use(Option);
Vue.use(Tag);
Vue.use(Tree);
Vue.use(Steps);
Vue.use(Step);
Vue.use(Tabs);
Vue.use(TabPane);
Vue.use(Cascader);
Vue.use(Upload);
Vue.use(CheckboxGroup);
Vue.use(Checkbox);
Vue.use(Radio);
Vue.use(RadioGroup);
Vue.use(RadioButton);
Vue.use(Popover);
Vue.prototype.$message = Message;
Vue.prototype.$confirm = MessageBox.confirm;