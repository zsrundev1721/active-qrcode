<template class='home'>
  <div class="home">
    <el-container>
      <!-- 头部区域 -->
      <el-header>
        <el-row>
          <el-col :span="22">
            <div class="grid-content bg-purple">活码后台管理系统</div>
          </el-col>
          <el-col :span="2">
            <el-dropdown @command="handleCommand">
              <span class="el-dropdown-link" style="color:#fff;  cursor: pointer;">
                {{username}}
                <i class="el-icon-arrow-down el-icon--right"></i>
              </span>
              <el-dropdown-menu slot="dropdown">
                <el-dropdown-item command="a">修改密码</el-dropdown-item>
                <el-dropdown-item command="b">退出登录</el-dropdown-item>
              </el-dropdown-menu>
            </el-dropdown>
          </el-col>
        </el-row>
      </el-header>
      <!-- 内容区域 -->
      <el-container>
        <!-- 左侧菜单栏区域 -->
        <el-aside :width="isCollapse?'64px':'200px'">
          <div class="toggle-button" @click="collapse">|||</div>
          <el-menu
            class="el-menu-vertical-demo"
            background-color="#333744"
            text-color="#fff"
            active-text-color="#409eff"
            :collapse="isCollapse"
            :collapse-transition="false"
            router
            :default-active="activePath"
          >
            <el-menu-item index="/activecode">
              <i class="el-icon-menu"></i>
              <span @click="saveMenustatus('/activecode')">活码管理</span>
            </el-menu-item>
            <el-menu-item index="/user" v-if="username=='admin'">
              <i class="el-icon-menu"></i>
              <span @click="saveMenustatus('/user')">用户管理</span>
            </el-menu-item>
            <el-menu-item index="/domain" v-if="username=='admin'">
              <i class="el-icon-menu"></i>
              <span @click="saveMenustatus('/domain')">域名管理</span>
            </el-menu-item>
          </el-menu>
        </el-aside>
        <!-- 右侧内容显示区域 -->
        <el-main>
          <router-view></router-view>
        </el-main>
      </el-container>
    </el-container>
    <el-dialog title="修改密码" :visible.sync="changePwdvisible" width="40%">
      <el-form label-width="150px" :model="form" ref="form">
        <el-form-item label="用户名称" prop="username" required>
          <el-input v-model="form.username" disabled></el-input>
        </el-form-item>
        <el-form-item label="用户密码" prop="password" required>
          <el-input v-model="form.password"></el-input>
        </el-form-item>
        <el-form-item label="新用户密码" prop="setpassword" required>
          <el-input v-model="form.setpassword"></el-input>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="changePwdvisible = false">取 消</el-button>
        <el-button type="primary" @click="changePwd">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>
<script>
import { setpass } from "../../axios/api";
export default {
  data() {
    return {
      menulist: [],
      isCollapse: false,
      username: sessionStorage.getItem("username"),
      activePath: "",
      changePwdvisible: false,
      form: {
        username: sessionStorage.getItem("username"),
        password: "",
        setpassword: "",
      },
    };
  },
  methods: {
    logout() {
      sessionStorage.clear();
      this.$router.push("/login");
    },

    collapse() {
      this.isCollapse = !this.isCollapse;
    },

    saveMenustatus(path) {
      this.activePath = path;
    },
    handleCommand(command) {
      if (command == "b") {
        this.logout();
      }
      if (command == "a") {
        this.changePwdvisible = true;
      }
    },

    //修改密码
    changePwd() {
      this.$refs.form.validate(async (valid) => {
        if (valid) {
          const res = await setpass(this.form);
          if (res.status == 201) {
            this.$message.success("修改密码成功");
            sessionStorage.removeItem("token");
            sessionStorage.removeItem("username");
            this.$router.push("/login");
          }
        }
      });
    },
  },

  created() {
    this.saveMenustatus(this.$router.history.current.path);
  },
};
</script>
<style lang="less" scoped>
.el-header {
  background-color: #373d41;
  font-size: 25px;
  font-weight: 500;
  color: #fff;
  padding-top: 10px;
}
.el-aside {
  background-color: #333744;
  height: 92vh;
  color: #fff;
  .el-menu {
    border-right: none;
  }
  .toggle-button {
    background-color: #4a5064;
    text-align: center;
    font-size: 8px;
    line-height: 24px;
    letter-spacing: 0.2rem;
    cursor: pointer;
  }
}
.el-main {
  background-color: #eaedf1;
  max-height: 900px;
  overflow: auto !important;
}
</style>