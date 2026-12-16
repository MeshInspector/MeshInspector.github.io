/*
 @licstart  The following is the entire license notice for the JavaScript code in this file.

 The MIT License (MIT)

 Copyright (C) 1997-2020 by Dimitri van Heesch

 Permission is hereby granted, free of charge, to any person obtaining a copy of this software
 and associated documentation files (the "Software"), to deal in the Software without restriction,
 including without limitation the rights to use, copy, modify, merge, publish, distribute,
 sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is
 furnished to do so, subject to the following conditions:

 The above copyright notice and this permission notice shall be included in all copies or
 substantial portions of the Software.

 THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING
 BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM,
 DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

 @licend  The above is the entire license notice for the JavaScript code in this file
*/
var NAVTREE =
[
  [ "MeshLib JavaScript Docs", "index.html", [
    [ "About", "../index.html", null ],
    [ "Live Demo", "^https://demo.meshlib.io/", null ],
    [ "Getting Started", "../InstallationGuide.html", [
      [ "Python", "../MeshLibPythonSetupGuide.html", null ],
      [ "C++", "../MeshLibCppSetupGuide.html", null ],
      [ "C#", "../MeshLibCSharpSetupGuide.html", null ],
      [ "C", "../MeshLibCSetupGuide.html", null ],
      [ "JavaScript", "../MeshLibJsSetupGuide.html", null ],
      [ "Rust", "../MeshLibRustSetupGuide.html", null ],
      [ "Java", "../MeshLibJavaSetupGuide.html", null ],
      [ "CMake", "../MeshLibCmakeSetupGuide.html", null ]
    ] ],
    [ "License", "../License.html", null ],
    [ "How to cite", "../Citation.html", null ],
    [ "Tutorials", "../Tutorials.html", [
      [ "Create First Plugin using C++", "../FirstPluginTutorial.html", null ],
      [ "Support Generator Tool using C++", "../SupportGeneratorTutorial.html", null ]
    ] ],
    [ "Examples", "../Examples.html", [
      [ "C++ Application Based on MeshLib", "../Examples.html#CppApplication", [
        [ "Application Based on MeshLib", "../BasedApplication.html", null ]
      ] ],
      [ "General Samples", "../Examples.html#GeneralExamples", [
        [ "Mesh Load and Save", "../ExampleMeshLoadSave.html", null ],
        [ "Export Raw Triangles", "../ExampleMeshExport.html", null ],
        [ "Mesh Modification", "../ExampleMeshModification.html", null ],
        [ "Mesh Boolean", "../ExampleMeshBoolean.html", null ],
        [ "Mesh Decimate", "../ExampleMeshDecimate.html", null ],
        [ "Mesh Offset", "../ExampleMeshOffset.html", null ],
        [ "Mesh Weighted Offset", "../ExampleMeshOffsetWeighted.html", null ],
        [ "Mesh Fill Hole", "../ExampleMeshFillHole.html", null ],
        [ "Mesh Stitch Holes", "../ExampleMeshStitchHole.html", null ],
        [ "Mesh Fix Degeneracies", "../ExampleMeshFixDegeneracies.html", null ],
        [ "Signed Distance", "../ExampleSignedDistance.html", null ],
        [ "Signed Distance Point To Mesh", "../ExampleSignedDistancePointToMesh.html", null ],
        [ "Signed Distances", "../ExampleSignedDistances.html", null ],
        [ "Global Registration", "../ExampleGlobalRegistration.html", null ],
        [ "Mesh ICP", "../ExampleMeshICP.html", null ],
        [ "Mesh Extrude", "../ExampleMeshExtrude.html", null ],
        [ "Mesh Free Form Deformation", "../ExampleFreeForm.html", null ],
        [ "Mesh Laplacian Deformation", "../ExampleLaplacian.html", null ],
        [ "Mesh Denoise", "../ExampleNoiseDenoise.html", null ],
        [ "Triangulation", "../ExampleTriangulation.html", null ],
        [ "Points to Mesh", "../ExamplePointsToMesh.html", null ],
        [ "Contour Triangulation", "../ExampleContourTriangulation.html", null ],
        [ "Terrain Triangulation", "../ExampleTerrainTriangulation.html", null ],
        [ "Fusion", "../ExampleFusion.html", null ],
        [ "Text to Mesh", "../ExampleMeshFromText.html", null ]
      ] ],
      [ "Collisions", "../Examples.html#Collisions", [
        [ "Detect Collisions", "../ExampleDetectCollisions.html", null ],
        [ "Detect Collisions Precise", "../ExampleDetectCollisionsPrecise.html", null ],
        [ "Detect Self-Intersections", "../ExampleDetectSelfIntersections.html", null ]
      ] ],
      [ "Python Specific Samples", "../Examples.html#PythonSpecificExamples", [
        [ "Viewer", "../ExampleViewer.html", null ],
        [ "Volume Rendering", "../ExampleViewerVolumeRender.html", null ],
        [ "Plotly Visualization", "../ExamplePlotly.html", null ],
        [ "Using Numpy", "../ExampleNumpy.html", null ],
        [ "Numpy Triangulation", "../ExampleNumpyTriangulation.html", null ],
        [ "Offset with Cuda", "../ExampleCudaOffset.html", null ],
        [ "Open Dicom Files", "../ExampleDicomFiles.html", null ]
      ] ]
    ] ],
    [ "Switching from Other Libraries", "../SwitchingFromOtherLibraries.html", null ],
    [ "Package Overview", "../PackageOverview.html", [
      [ "File Format Support", "../FileFormatSupport.html", null ],
      [ "Mesh Structure", "../MeshStructureOverview.html", null ],
      [ "Basic Math Types", "../BasicMathTypesOverview.html", null ],
      [ "Float vs Double", "../FloatVSDouble.html", null ],
      [ "Data Model Class Hierarchy", "../DataModel.html", null ],
      [ "Spaces and Transformations", "../SpacesHelp.html", null ],
      [ "How to use С++ Example Plugin", "../ExamplePluginOverview.html", null ],
      [ "State Plugins Overview", "../StatePluginsHelp.html", null ],
      [ "How to Add Plugin", "../HowtoAddPluginOverview.html", null ],
      [ "How to Connect a 3D Scanner", "../ScannerBackendGuide.html", null ],
      [ "Internationalization Guide", "../I18nGuide.html", null ]
    ] ],
    [ "API", "../APIPage.html", [
      [ "C++", "../Cpp/APICppPage.html", null ],
      [ "Python", "../Py/APIPyPage.html", null ],
      [ "C", "../C/APICPage.html", null ],
      [ "C#", "../Csharp/APICsharpPage.html", null ],
      [ "JavaScript", "APIJsPage.html", [
        [ "Namespace List", "namespaces.html", [
          [ "Namespace List", "namespaces.html", "namespaces_dup" ],
          [ "Namespace Members", "namespacemembers.html", [
            [ "All", "namespacemembers.html", "namespacemembers_dup" ],
            [ "Functions", "namespacemembers_func.html", "namespacemembers_func" ],
            [ "Enumerations", "namespacemembers_enum.html", null ],
            [ "Enumerator", "namespacemembers_eval.html", null ]
          ] ]
        ] ],
        [ "Class List", "annotated.html", [
          [ "Class List", "annotated.html", "annotated_dup" ],
          [ "Class Index", "classes.html", null ],
          [ "Class Hierarchy", "hierarchy.html", "hierarchy" ],
          [ "Class Members", "functions.html", [
            [ "All", "functions.html", "functions_dup" ],
            [ "Functions", "functions_func.html", "functions_func" ],
            [ "Variables", "functions_vars.html", "functions_vars" ]
          ] ]
        ] ],
        [ "File List", "files.html", [
          [ "File List", "files.html", "files_dup" ],
          [ "File Members", "globals.html", [
            [ "All", "globals.html", "globals_dup" ],
            [ "Functions", "globals_func.html", "globals_func" ],
            [ "Enumerations", "globals_enum.html", null ],
            [ "Enumerator", "globals_eval.html", "globals_eval" ]
          ] ]
        ] ]
      ] ],
      [ "Rust", "../Rust/APIRustPage.html", null ],
      [ "Java", "../Java/APIJavaPage.html", null ]
    ] ],
    [ "Third-Party Dependencies", "../ThirdParty.html", null ]
  ] ]
];

var NAVTREEINDEX =
[
"../APIPage.html",
"__all_8d_8mts.html#a0aaa2ca9f0e16f29713208cff96951ae",
"__all_8d_8mts.html#a1efa0986c4276f9724da0ec52578158c",
"__all_8d_8mts.html#a2ecd0d7ddcd1e9f0b543241641ab6364",
"__all_8d_8mts.html#a404a74bd0ee0244bde1dcd1b42f2a19cae3260c46db3e5aa15846720aeaaff6c7",
"__all_8d_8mts.html#a529a822855c6e20782142a9f97fe5516",
"__all_8d_8mts.html#a692a0541466276ab6e23d6b059d1ae03",
"__all_8d_8mts.html#a7b9f597f07dd8939761f36bd4874018f",
"__all_8d_8mts.html#a8e7114573f35b01cd8a9fb0a4e257461a58233d38547b779c4adf63c6fa63abfd",
"__all_8d_8mts.html#aa09ed9d7e7685fd95b007492adc508a8",
"__all_8d_8mts.html#ab2749aac99b6411cb592a914ee8b30c1",
"__all_8d_8mts.html#ac9966ec2ccbd317ac52c5a9bb7c14ebd",
"__all_8d_8mts.html#add103a23b0ccd4a5d41187d0d78fc1b4",
"__all_8d_8mts.html#af00991e20c4080c7229a0c9b4b5e80a6",
"__all_8d_8mts.html#affa286af006ec9fdc32148d0fe02a0cc",
"classAddVisualProperties__MR__FeatureObject__MR__DimensionsVisualizePropertyType__diameter.html#a2d690576869307691fe53e28f4440f25",
"classAddVisualProperties__MR__FeatureObject__MR__DimensionsVisualizePropertyType__diameter__MR__39aa344e4d984b5e84a0ec28f85ea294.html#afc751b4f2275f8972511e06fade48fd7",
"classAngleMeasurementObject.html#a5d8ca3d0e1fdfb6e41c4c0ab944413fc",
"classBall3d.html#a4caad6d01bb22b1cfdea26c072092c70",
"classBooleanPreCutResult.html#ab1cf94d4002b4215952618cf609908d0",
"classBox2f.html#a8d811b780c2147b4fb80dea863841b19",
"classBox__unsigned__short.html#aab4703f29c8dcc5fa83426a427d78e06",
"classBuffer__MR__UndirectedEdgeId.html#a128846522655537751de04a880ace434",
"classChangeMeshTopologyAction.html#ae7fb3cf039ffdd538bf435306a94c1dd",
"classCircleObject.html#a5c506b8cbc21713ad82f532a10e6bfb8",
"classCone3f.html#a9095e0e9be87c57a27afe668dd61c593",
"classConvertToIntVector.html#a18d108288255c3a237e8afb7dcae3611",
"classCylinderObject.html#ad1a6bbfd98639fdd0e18e4b99b69e389",
"classDipoles.html#acb06cdb16178df1beb904b588f221dbd",
"classDistanceMeasurementObject.html#add8c309a5892e6c66429d11c9129a1b2",
"classEdgeId.html#a4f31fd34f61d212cfa6fb6d217c9c1a1",
"classEdgeScalars.html#ad57cbd6c7dbc9ea4f4fa2908f9bcfa0f",
"classFaceBitSet.html#a6a965a4344e2584bb372afd595917cad",
"classFaceNormals.html#abc5933827fcae4d50e7e6043c4b4cf5f",
"classFeatureObjectProjectPointResult.html#ac0b28f24800d2337adcf2a79d29ac6f0",
"classFeatures_1_1Traits_1_1Binary__MR__Features__Primitives__Plane__MR__Features__Primitives__ConeSegment.html#afaa0a6e03e6f44f5066d9c4f24c74b54",
"classFitBSplineSurfaceToMeshSettings.html#a971595ad48bf4db600651a454aea752c",
"classGcodeProcessor__BaseAction__MR__Vector3f.html",
"classGraphVertBitSet.html#a97ec125037c9d08b255387342f5d3abd",
"classIOFilter.html#ac4265d67157ac21aeee83fcc03dbfcf3",
"classIteratorRange__MR__ChunkIterator.html#a1b1b9ee3101160bddaae7529be7a41f3",
"classLineObject.html#aaeb519909c979c34988ed2669416d955",
"classMapOrHashMap__MR__UndirectedEdgeId__MR__EdgeId.html#afc0263f16563ed1932214c14f46e87b2",
"classMatrix3i64.html",
"classMeasurementObject.html#a567ed232cb75887ff2a766f075292b2c",
"classMeshApproxRelaxParams.html",
"classMeshComponents_1_1LargeByAreaComponentsSettings.html#a591ae6c4ebb156b3493d23759055c7ba",
"classMeshOnVoxelsT__const__MR__Mesh__MR__VdbVolume.html#a05ad911143f64814712ccffcb9b42ec3",
"classMeshTexture.html#a191f0233d446f254880457cf0ca39789",
"classMeshTriPoint.html#ad598c79a17b7b3d5a1f74c28bc9d6e8e",
"classNesting_1_1BoxNestingOptions.html#a43effb1778ef178ede87dbf696fff95a",
"classNoDefInit__MR__Id__MR__ICPElemtTag.html#a784a7d1083810efbfed4518d14802f3f",
"classNodeNode.html",
"classObject.html#a3bbecdae29b6bf592e46329201a77b32",
"classObjectDistanceMap.html#ad3ed9daa25a786490956e73c4ac33e7d",
"classObjectLabel.html#a71b99bc9cdcd19d5de93e53672893d59",
"classObjectLinesHolder.html#a53b68dd62457845e2cb9c5435bd18208",
"classObjectMesh.html#adc1c55c67881a457d01aa39a2b896f18",
"classObjectPoints.html#a1000d74f457e790fac1433622e3d18bc",
"classObjectPointsHolder.html#ae76eecd559e9f6d763229116cc1b88e5",
"classObjectVoxels.html#ae15d1c532d3ff311f13045aee2530673",
"classPartialChangeMeshDataAction.html#a15c4a7e5d57a72610257e76cfb431e45",
"classPlaneObject.html#a099f956de8e89d7f31672bb1da6a73af",
"classPointCloudRelaxParams.html#a379a708fb55103cc544c8277184e50eb",
"classPointObject.html#adfd052449c1a75bc3be2f051ad016e5e",
"classPointsToDistanceVolumeParams.html#a99268c7b605437889472e415da5fd652",
"classPolylineTopology.html#a2f65de6bf32607b28e0671d504c137bb",
"classProjectAttributeParams.html#a6742171bbbaf08b6ec87442acca60bea",
"classRadiusMeasurementObject.html#af5921f79d8d930e5ffcac4dd0c357154",
"classResolveMeshDegenSettings.html#a3ec83c76c3008fd35628e95a77e7fe13",
"classSegmPointf.html#a107dd4d0e7155348c4f6d3db03255635",
"classSimpleBinaryVolume.html#a1e534b356855fa9dd632cd43a5168919",
"classSphereObject.html#a2a06a46abce3bdee322c94482aa09b8d",
"classSymMatrix2f.html#a0d372210f432757a0435f7a6df8abca4",
"classSymMatrix4d.html#aaa5f3bf24293a382da32581a842313aa",
"classTexturePerFace.html#a203aa5cac0e6f2fadf84b4a153a56c54",
"classTriPointf.html#a62cf3b52b59f802cb73a1326642ade8e",
"classTypedBitSet__MR__Id__MR__ICPElemtTag.html",
"classUndirectedEdgeBitSet.html#ada3bea0378112492ec92c7ae5cb44231",
"classUnionFind__MR__VertId.html#abda864b356c760fcd0733b2bab235ea1",
"classVector3i64.html#a6bb7b02f7cdc9ce8174285cae67384f1",
"classVector__MR__AABBTreeWideLeafTri.html#a6e11f7ff15b7ea5e92f9dfb7c07aa402",
"classVector__MR__BoxedLeaf__MR__AABBTreeTraits__MR__UndirectedEdgeTag__MR__Box2f.html#af32855ab5c4679236eb0c1e3359eb310",
"classVector__MR__FanRecord__MR__VertId.html#a4387815e21fd94cc4562a830c2504044",
"classVector__MR__ICPGroupPairs__MR__Id__MR__ICPElemtTag.html#a7e0f9f6ea3bcf76095e1b7a348350baf",
"classVector__MR__ModelPointsData__MR__ObjId.html#a44c3d696abd8f5e3402fc877c7b05c71",
"classVector__MR__ObjId__MR__VoxelId.html#aa41a9cc297017bb1a319bf15a6b51368",
"classVector__MR__QuadraticForm3f__MR__VertId.html#a09cf8b91bea106861982b551de5def4d",
"classVector__MR__VarEdgeTri.html#a4c00531b5c5785a499851eb08ee8c42f",
"classVector__MR__Vector__MR__VarEdgeTri.html#a70f945d5bfc2e51d562c82b65db8e4d5",
"classVector__MR__VoxelId__MR__FaceId.html#acd3c5126e09a7130562a04e0d4fd5924",
"classVector__int__MR__FaceId.html#ad8c7f077d535a2e08a4b1a3e3664e50d",
"classVector__std__filesystem__path__MR__TextureId.html#afee296b826561ad17855031d8cb3cac5",
"classVertBitSet.html#a712d693861df2aabd26d289e6a212551",
"classVertMap.html#a46c9cab241a065d3286fbada5f8d53c8",
"classVisualObject.html#a4559a0a8fd5c8bfc8268f2987c6061c7",
"classVoxelMetricParameters.html#afb6ee18addbd6694b702b51e0e26a1d1",
"classWeightedShell_1_1DistanceVolumeCreationParams.html#ad9e8fcceb1e348fb591042de5d15ea63",
"classexpected__MR__FittedBSplineSurface__std__string.html#aa0c4f465d2f8d4aa6e4e332fa733f885",
"classexpected__MR__SimpleVolumeMinMax__std__string.html#a78c0b72b5b15aa9fec2dd9c0a6b15ace",
"classexpected__std__array__MR__SimpleVolumeMinMax__3__std__string.html#a98644a63ec941a65df8f3686a1240f54",
"classphmap_1_1phmap__flat__hash__map__MR__EdgeId__MR__EdgeId__phmap__Hash__MR__EdgeId__phmap__Eqc9f4efd2cb6d8100fdcd5ad4d71a7f85.html",
"classphmap_1_1phmap__flat__hash__map__MR__NodeId__MR__NodeId__phmap__Hash__MR__NodeId__phmap__Eq3a6680d43111b5cb99f0943b8153fb0b.html#a7a1e5c6879567130ffea50f3e144253c",
"classphmap_1_1phmap__flat__hash__map__MR__UndirectedEdgeId__MR__UndirectedEdgeId__phmap__Hash__M5babcf2cf33c28004ab83b69de269248.html#ab15160386cb858cee34ac5a6599c3100",
"classphmap_1_1phmap__flat__hash__map__MR__VertId__float__phmap__Hash__MR__VertId__phmap__EqualTofc3d12b62dc20817f78b0cc28b119f7d.html",
"classstd__array__MR__AffineXf3f__4.html",
"classstd__function__MR__Processing__from__const__MR__MeshProjectionResult__ref__MR__Ball3f__ref.html#a52d5c93c17e126c6d15ce9f4c0f4cc67",
"classstd__function__expected__void__std__string__from__const__MR__SimpleVolumeMinMax__ref__int.html#a7913259a3518a55833ab1b043e2dd719",
"classstd__function__void__from__MR__VertId__const__MR__Vector3f__ref.html#afee2d071e89731953964b3d2ef6e58f2",
"classstd__optional__MR__ObjectMeshData.html#a62e3a2cb19fc61fa7bcf819fce060f01",
"classstd__pair__MR__DistanceMap__MR__DistanceMap.html#a51d2b59f6eb9191b26be39c5c358b05c",
"classstd__pair__const__MR__VertId__MR__FlowAggregator__Flows.html",
"classstd__shared__ptr__MR__ChangeActiveBoxAction.html",
"classstd__shared__ptr__MR__ChangeMeshTopologyAction.html#aae966752a63a8b78508e6d5e1ee2d41b",
"classstd__shared__ptr__MR__ChangePolylineTopologyAction.html#a69169c2425ad53280b4e1c85006c71e3",
"classstd__shared__ptr__MR__FastWindingNumber.html#addc606eb99e8ece59b0619d6dc2f2d00",
"classstd__shared__ptr__MR__ObjectComparableWithReference.html#a62c0de400aac07157de1abddcfb424e0",
"classstd__shared__ptr__MR__PlaneObject.html#a23e5ea0a50ec870be63a9d09e875b536",
"classstd__shared__ptr__const__MR__PointCloud.html#a5b22a92163e2987c499cf0e8d931e717",
"classstd__variant__MR__Polynomial__float__0__MR__Polynomial__float__1__MR__Polynomial__float__2_ae3b0a1d42de0eaddc403a8daeed3d7f.html#ae8ff4eccb58fe69dde4aee00fb82a10f",
"classstd__vector__MR__AffineXf3f__MR__Allocator__MR__AffineXf3f.html#a68dcee4741368075ff9e08d58f8e5b28",
"classstd__vector__MR__Color__MR__Allocator__MR__Color.html#a4457108e79f79b7609cabcfdd4286445",
"classstd__vector__MR__EdgeTri.html#a9319026f79e7cf56508e37c53dfec972",
"classstd__vector__MR__FillHoleItem.html#a0b7fe5600dbd65479714c6c09ab23671",
"classstd__vector__MR__Graph__EndVertices__MR__Allocator__MR__Graph__EndVertices.html#a52c8ae598d55f494e681c237221d8059",
"classstd__vector__MR__Mesh.html#a25efc333629f207c57a68e06dc6c77c7",
"classstd__vector__MR__Mesh__ptr.html#a10b5f1f06fd877af2be140ac40b7899d",
"classstd__vector__MR__ObjVertId.html#af86681f012547d9c65277b746d20b537",
"classstd__vector__MR__PointsProjectionResult.html#a3ceff4b15f73b8e21b7196799d4e5f8b",
"classstd__vector__MR__ThreeVertIds__MR__Allocator__MR__ThreeVertIds.html#ab40643d55507a4ecce587b48cef69fba",
"classstd__vector__MR__Vector2d.html#ac02f6ac766d69bdd728a0506eb4a361c",
"classstd__vector__MR__Vector3i__MR__Allocator__MR__Vector3i.html#abe49b4f74f6807acdaf4bbee8fd8ebce",
"classstd__vector__MR__VoxelId__MR__Allocator__MR__VoxelId.html#afdead5ec6cc09784d9564efbeadbca30",
"classstd__vector__float.html#aef4e012fd705949ea37d7301da0965e2",
"classstd__vector__std__array__float__33__MR__Allocator__std__array__float__33.html#ad083b68478010f335890036736247594",
"classstd__vector__std__shared__ptr__MR__Mesh.html#a7e3f9cb18cf4b0e7094d08b8fc346b9e",
"classstd__vector__std__shared__ptr__const__MR__Object.html#a831c8383eaaf3691eca8fe13eb24551a",
"classstd__vector__std__vector__MR__Vector3d.html#a699ca1ba0a5e6a036ff8096bac9509be",
"globals_eval_i.html",
"index_8d_8mts.html#a1b6a1f9eface3bb5baf7a239b169af61",
"index_8d_8mts.html#a3cc8e548b1f6c61802b01b59ee451e4a",
"index_8d_8mts.html#a5f76c164bf2bc3ecceedee9a3a15b1f5",
"index_8d_8mts.html#a82f7a16ce8bfea81afe46e0af9ace5b8",
"index_8d_8mts.html#aa5eaeb11d38f8db9b3a505aeafa9dc15",
"index_8d_8mts.html#aceac7647449f7cb28c4b8a3c0d7ddf43",
"index_8d_8mts.html#af4667c07b53c33660f2ae5a96409a73a",
"namespaceLinesLoad.html#aa46b66ac20d8ab3412f145d125891378",
"namespaceMeshSave.html#a6784df764977051b607b1b9322e28426",
"namespaceVoxelsLoad.html#a3ecc1b6894b73a1a467d5464004946fe"
];

var SYNCONMSG = 'click to disable panel synchronization';
var SYNCOFFMSG = 'click to enable panel synchronization';
var LISTOFALLMEMBERS = 'List of all members';