<template>
<div style="width: 1200px;margin: 0 auto">
  <el-row :gutter="20">
    <el-col :span="12">
      <el-card><img src="/imgs/reg.png" width="100%"></el-card>
    </el-col>
    <el-col :span="12">
      <el-form label-width="80px">
        <el-form-item>
          <h1>立即注册<a href="/login" style="color: #0aa1ed; float: right;
            text-decoration: none;font-size:15px">已有账号?现在登录</a></h1>
        </el-form-item>
        <el-form-item label="用户名"><el-input placeholder="请输入用户名"></el-input>
        </el-form-item>
        <el-form-item label="密码"><el-input placeholder="请输入密码"></el-input>
        </el-form-item>
        <el-form-item label="昵称"><el-input placeholder="请输入昵称"></el-input>
        </el-form-item>
      </el-form>
    </el-col>
  </el-row>
</div>
</template>

<script>
export default {
  name: "RegView"
}
</script>

<style scoped>

</style>