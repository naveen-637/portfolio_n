const config={output:'export',trailingSlash:true,images:{unoptimized:true},devIndicators:false,
  webpack(config){config.module.rules.push({test:/\.(frag|vert|glsl)$/,type:'asset/source'});return config}
};
export default config;
