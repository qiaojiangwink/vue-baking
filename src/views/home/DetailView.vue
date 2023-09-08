<template>
  <div style="width: 1200px;margin: 0 auto">
    <el-row :gutter="20">
      <el-col :span="18">
        <el-card>
          <h1 style="color: orange;text-align: center">
            蔓越莓绿豆糕，味道还不错值得一试!</h1>
          <p style="font-size: 12px;color: #666;text-align: center">
            作者:克晶姐 | 发布时间:2023/9/7 10:21:30 | 阅读次数:128
          </p>
          <el-divider></el-divider>
          <el-card style="font-size: 12px">
            <b style="color: #0aa1ed">摘要:</b>
            蔓越莓绿豆糕，好吃到爆。隔壁小孩都被馋哭了!
          </el-card>
          <p style="height: 500px">文章正文</p>
        </el-card>
        <!--   评论相关     -->
        <el-card style="margin-top: 10px;">
          <p>发一条友善的评论</p>
          <el-divider></el-divider>
          <el-row>
            <el-col :span="22">
              <el-input placeholder="请输入评论的内容"></el-input>
            </el-col>
            <el-col :span="2">
              <el-button type="primary">发布</el-button>
            </el-col>
          </el-row>
          <!--     评论列表     -->
          <el-row style="margin-top: 10px" v-for="item in 4">
            <el-col :span="2">
              <el-avatar src="/imgs/head.jpg"></el-avatar>
            </el-col>
            <el-col :span="22">
              <span style="font-weight: bold;color: orange">传奇哥:</span>
              <p style="margin: 5px 0">看起来很好吃</p>
              <span style="font-size: 12px;color: #666">2023/9/7 10:38:20</span>
            </el-col>
          </el-row>

        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card>
          <div id="head_div"></div>
          <div style="text-align: center;position: relative;top: -50px">
            <img src="/imgs/head.jpg"
                 style="border: 5px solid white;
                 border-radius: 90px;width: 90px;height: 90px">
            <p style="font-weight: bold;font-size: 20px;margin: 0">传奇哥</p>
            <i class="el-icon-edit">本文作者</i><br>
            <i class="el-icon-time">2023/9/7 10:50:20</i>
          </div>
        </el-card>
        <!--    作者其它文章      -->
        <el-card style="margin: 10px 0">
          <h3>作者其它文章</h3>
          <el-divider></el-divider>
          <el-row :gutter="20" v-for="item in 4">
            <el-col :span="10">
              <img src="/imgs/a.jpg" width="100%" height="70px">
            </el-col>
            <el-col :span="14">
              <p style="margin: 0;height: 50px">枣泥面包好吃到爆!</p>
              <i class="el-icon-time"> 2023/9/7</i>
            </el-col>
          </el-row>
        </el-card>
        <!--    热门文章     -->
        <el-card style="margin: 10px 0">
          <h3>热门文章</h3>
          <el-divider></el-divider>
          <el-row :gutter="20" v-for="item in 4">
            <el-col :span="10">
              <img src="/imgs/a.jpg" width="100%" height="70px">
            </el-col>
            <el-col :span="14">
              <p style="margin: 0;height: 50px">枣泥面包好吃到爆!</p>
              <i class="el-icon-time"> 2023/9/7</i>
            </el-col>
          </el-row>
        </el-card>

      </el-col>
    </el-row>
  </div>
</template>

<script>
export default {
  name: "DetailView"
}
</script>

<style scoped>
#head_div {
  height: 90px;
  background-image: url("/public/imgs/avarbg.jpg");
}
</style>