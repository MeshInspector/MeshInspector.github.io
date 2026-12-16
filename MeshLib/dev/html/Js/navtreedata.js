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
"__all_8d_8mts.html#a0a8601eb3acdfd3994709049c6dccdf5",
"__all_8d_8mts.html#a1ed66dee4169e631ffc7e3f67bdc08bf",
"__all_8d_8mts.html#a2e156d9eed15c0ed418b1233cdb3a6c5",
"__all_8d_8mts.html#a3fb396157f99f79ad073439eb0bc5a63",
"__all_8d_8mts.html#a51b2dcd7324d7b4740ca89c3b4688f77a9848f9d36f29c8fae49c4bba3c8871ab",
"__all_8d_8mts.html#a674bed51424d8d6a3e15261cf4319c0f",
"__all_8d_8mts.html#a7a506730f7dfbcea1b0211081d5d42b7",
"__all_8d_8mts.html#a8cde8194e167de21325dcfd17588f3f9",
"__all_8d_8mts.html#a9e05bd595b541c92f3a670839fc11d4b",
"__all_8d_8mts.html#ab06cea1ce5cf3b6d1222e70eedf76397",
"__all_8d_8mts.html#ac5d96143a120a4a89d0277ecf46285c4",
"__all_8d_8mts.html#ad9105efab70dbbdf7752b6cd73277f8d",
"__all_8d_8mts.html#aeac96ee4cdfe62bfdaecaebf59865d3f",
"__all_8d_8mts.html#afc117c6dc75e2dc50cd179f206ba38cc",
"classAABBTreePolyline2.html#a12a8d42e5f6181fd05578c3fdef6e487",
"classAddVisualProperties__MR__FeatureObject__MR__DimensionsVisualizePropertyType__diameter__MR__39aa344e4d984b5e84a0ec28f85ea294.html#a72fdcebc06e4b40bf833675f838d5f64",
"classAlphaShapeData.html#a2575235076557945cc5fd33661f989d1",
"classBMap__MR__VoxelId__MR__VoxelId.html#a2bddf3db258fc587d84d22723483a77a",
"classBitSet.html#a3e93b2b6caefc641c51732a7e0781297",
"classBox1i.html#afb3845637fcdc0af07b32b476a738881",
"classBox3i.html#a0793b154cce0696d58f4e74304969ccb",
"classBuffer__MR__Id__MR__ICPElemtTag__MR__Id__MR__ICPElemtTag.html#aebdb9bd3620af93750aa0ea42b0d8b03",
"classBuffer__unsigned__char.html#a65ef091a7fff5eaa985408e731035a06",
"classChangePointCloudAction.html#ab7ba2a1061adc01a31be83d623a150d9",
"classCircleObject.html#ae10a6d6f969b9f260bb90fec09d4fc50",
"classConeObject.html#a68e4312889cf3cf28213ce320d1edaf6",
"classCutAroundVertSetsParams.html#a63ca58feebf9dab394f8888e68f60b95",
"classDecimateSettings.html#a19532b4b6af7982ecfe4a4791ce59ab2",
"classDistanceMap.html#a99c72eb284d8fda3cfcea49847dbf2ed",
"classDoubleOffsetSettings.html#afb4801cc792e3e10d0483518f5b738a4",
"classEdgeMap.html#afe0828e81264e7fa270f4b2f5f37c4b9",
"classEdges.html#a5ed9d733bd278c0222266a4f8f373862",
"classFaceColors.html#a639f12a50b20d31ce0df33c59f2f3aaf",
"classFaceSoup.html#af7db0703b7426486d88a7f520a876b04",
"classFeatures_1_1MeasureResult__Angle.html#a4d199022914616f5c03d56042f0c65fd",
"classFewSmallest__MR__PointsProjectionResult.html#afbbd55e94face6e10f1c8464a3cd47b9",
"classFixUndercuts_1_1DistMapImproveDirectionParameters.html#ad309c2b60035cc152f65b530b9fdc32a",
"classGraph.html#a023728c6400ff852545a5276303c425d",
"classGridSettings.html#a875fbf01014821c494104a4b84481d28",
"classId__MR__ICPElemtTag.html#a323d1f996464ed9d3e97d9007c524b17",
"classIteratorRange__MR__RingIterator__MR__NextEdgeSameOrigin.html#aef7dda94aefe0c20b48e43375b85e621",
"classLineObject.html#ae0b30094b8b2d5c5e7d8b1887c09b9fa",
"classMapOrHashMap__MR__VertId__MR__VertId.html#a35a24426dcebf9f660f9e928150bf2cb",
"classMatrix4__unsigned__char.html#a390e3aefcf3bd92486536cb7c68c8404",
"classMeasurementObject.html#a9ca24677369bf4d63ad5a916f20f2cc4",
"classMeshAttributesToUpdate.html#a82d92282ec9bd757852e6a0a654a40f9",
"classMeshEqualizeTriAreasParams.html#aa1e2695abba7beb7f988143ec80a631e",
"classMeshOrPoints.html#a37ddd1668d36f32cc066f49a77772459",
"classMeshToDistanceMapParams.html#a13f1f70e1ee04d5f8075b089de14308d",
"classMeshTriPointd.html#add2a6fa471e284b3016bec4ad5e695e5",
"classNesting_1_1BoxNestingOptions.html#af80d416a19f8788904ce88ef6889de1e",
"classNoDefInit__MR__FaceId.html#a438f8881857497172aaceceaf7c1f2d9",
"classNodeBitSet.html#a8afb10fc576e788e0e7c232e215b6a1c",
"classObjMap.html#a644d21ec25399aeb215217923e125bc7",
"classObjectDistanceMap.html#a7d20fa2d02ce6b59636895ca478ce666",
"classObjectLabel.html#a091d97250bf2b036d15530c3cb457ae7",
"classObjectLines.html#ae506eb4d700c0969bc5ba1ebfa535cff",
"classObjectMesh.html#a8426e059d16fb320d55dce6327eb298f",
"classObjectMeshHolder.html#ac4ce096b1fa89ed2b7697fe9af0e8399",
"classObjectPointsHolder.html#a65f5c4f2feeb6971f0a5c9c67f86a554",
"classObjectVoxels.html#a9782e3454591c18bd274d326d2c6da38",
"classParabolad.html",
"classPlanarTriangulation_1_1OutlineParameters.html#ad24e42460b34c56ae2c82a758697fea2",
"classPointAndDistance.html#a9683e9b75cf92f3bd648e6a00e8b2867",
"classPointObject.html#a56785d7995266bf79ad0e27fb73ef0a8",
"classPointsProjector.html",
"classPolylineProjectionResult3.html#aa10b14bc20561246bb18ebaa194e513b",
"classPositionVertsSmoothlyParams.html#a3d1f574c12c425e2835677db85601fef",
"classRadiusMeasurementObject.html#a711c178e4eb218ba179ef140be0099c0",
"classRegionId.html#a191cf282e73bbfb81bfb0888854a32b1",
"classSceneRootObject.html#abc1425310f17b1670228963336b69135",
"classSharpOffsetParameters.html#abe8ac97c32206a0e5f16073e60d1311c",
"classSpacingSettings.html#a5974ed7af2349eacfd056533c1053828",
"classSubdivideSettings.html#a7850326b07a45dd8a977d7c68db8eacb",
"classSymMatrix3i64.html#a83a6e384cc5fbed25a047086731c2837",
"classTextureBitSet.html#a74641fc8cf953e5ab70ebfd44304fa31",
"classTriCornerUVCoords.html#a548267943b2c9021a48207ba665ca7e5",
"classTriangulationHelpers_1_1Settings.html#afefcd700b66c8659bc40a58a4fa6fb94",
"classUiRenderParams.html#a3bf59f5954399321d89403a5af724a78",
"classUndirectedEdgeMap.html#a5961449fe355d3e3ef3f1b3ab0496183",
"classVarEdgeTri__FlaggedTri.html#a5658da29d92e5bf39aa274c6f9bda337",
"classVector4i.html#ad5496cacff7501be28f3a5e36c52d2aa",
"classVector__MR__AlphaShapeNei.html#a2a2be362fe693432c487df482af1763f",
"classVector__MR__BoxedLeaf__MR__ObjTreeTraits.html#ac39981e69ffae66c899fcee9a387b57e",
"classVector__MR__FittedSmoothSurface__MR__RegionId.html#adc8db5b2bc2147fad7584adfe37f7fb9",
"classVector__MR__Id__MR__SurfaceDistanceStartTag__MR__Id__MR__SurfaceDistanceStartTag.html#a173abefad6eda3d820f401bdbaf38c18",
"classVector__MR__MeshTexture__MR__TextureId.html#ac8d76304c4e090029fb747dcda3af9d2",
"classVector__MR__ObjId__MR__VoxelId.html#a49b71fbccb72abf359b4d7b506d3afa0",
"classVector__MR__QuadraticForm2f__MR__VertId.html#abdb5e90f9d4afc4435bc7a78ccf70114",
"classVector__MR__ToolPathSample.html#ae7a31036285f6630110426d319f5a99f",
"classVector__MR__Vector3i__MR__VertId.html",
"classVector__MR__VertBitSet__MR__ObjId.html#a5c53a589ddcfe3606572e647a55f38bf",
"classVector__MR__VoxelId__MR__VoxelId.html#a7c30c5d450af115a9cfa613dde9cfc7f",
"classVector__double__MR__RegionId.html#ad190375f33f701fff740eb49fae88ea1",
"classVector__int__MR__GraphVertId.html#ae7721c8c6dd6420e76df462ce3c59b64",
"classVector__std__array__MR__Vector3f__3__MR__FaceId.html#af9e5f8525c84bce382da6da30490ed3c",
"classVector__std__vector__MR__GraphEdgeId__MR__GraphVertId.html#a3d0f9e77875d47e7fbff65b783f3163f",
"classVertBitSet.html#a968306137e3e850824673e4044fab3db",
"classVertMap.html#a9757e683c095b00b3448242e69911a81",
"classViewportProperty__unsigned__char.html#aba3cdcb4c3ee6b794429c9579490fc20",
"classVoxelBitSet.html#ae3130ce1b2aa65c9f6a9bed835fe87bc",
"classVoxelsVolumeAccessor__MR__VdbVolume.html#a8183a5aee0344e08d72b310933d38b10",
"classXfBasedCache__MR__Box3f.html#ac846aec55bba80b5d5cab1e3c3b0de0a",
"classexpected__MR__ObjectLines__std__string.html#ae823ebde2f59715138747891666aa3ef",
"classexpected__MR__VertBitSet__std__string.html#af7c48e513fbec27b08ad976edf8de78f",
"classexpected__std__vector__MR__VdbVolume__std__string.html#af3cfb401a08337670f8b83bf1971cd95",
"classphmap_1_1phmap__flat__hash__map__MR__GraphVertId__MR__GraphVertId__phmap__Hash__MR__GraphVead8e35b658dd9793a2004e8a6e1b406d.html#aa1ca45191f90688a708e2c3b4c264c86",
"classphmap_1_1phmap__flat__hash__map__MR__PixelId__MR__PixelId__phmap__Hash__MR__PixelId__phmap_e2d0f257e8e70e671c4c1aaa990afab5.html#aa29b048d856709d19f0b00d289d09193",
"classphmap_1_1phmap__flat__hash__map__MR__VertId__MR__FlowAggregator__Flows__phmap__Hash__MR__Ve3e4c11a889ca78c5d87818044367be39.html#a96f313a9ccd8ecdf2903cc2fd105852f",
"classphmap_1_1phmap__flat__hash__map__int__MR__Box3i__phmap__Hash__int32__t__phmap__EqualTo__int74cbf8ed92646216e04d9a5bc4d50201.html#a1c65550925a6e775f66c0c5c506ffcd7",
"classstd__array__MR__SimpleVolumeMinMax__3.html#a61896bc1a2241bcc4f97b77d153c201b",
"classstd__function__bool__from__MR__EdgeId__const__MR__Vector3f__ref.html#a7bb97a7ba8940e47f052368996e5a4fc",
"classstd__function__float__from__size__t.html#ad39133f41b142cce1e1596d73ce99ce8",
"classstd__optional__MR__AllLocalTriangulations.html#aa02f40a3f70a9cf2d7791390e058e702",
"classstd__optional__MR__Sphere2d.html#a66037d927b79316fd8ed203caa87ac86",
"classstd__pair__MR__GraphEdgeId__float.html#a8a109007ff8ee3e8f09f6d761f257dfd",
"classstd__pair__const__int__MR__Box3i.html#ab5780e6d3041e694f2523ba5da2d2dcc",
"classstd__shared__ptr__MR__ChangeDualMarchingCubesAction.html#a3be2ace127277e3ab544898d0c53bb4f",
"classstd__shared__ptr__MR__ChangeObjectAction.html#a0c8111dbdb907a6d770453d4abbf6c6e",
"classstd__shared__ptr__MR__ChangeSceneAction.html#ab5d0497fbf580ce04f996b608776a74e",
"classstd__shared__ptr__MR__HistoryAction.html#a573af3748066ee372a765ac08d9b9937",
"classstd__shared__ptr__MR__ObjectGcode.html#af3429117cc9fa34ba3d6e2de3eb76cf6",
"classstd__shared__ptr__MR__PointMeasurementObject.html#ac1934dbeeac76c4228ef2af36fb4e95f",
"classstd__shared__ptr__const__MR__SceneRootObject.html#a7c840aca75885483746f7b9db66bba21",
"classstd__variant__MR__VertMap__phmap__flat__hash__map__MR__VertId__MR__VertId__phmap__Hash__MR_7c436a7d9d1d8cd49ca16ca6087df7f0.html#a4635a9bad49cf26710797b4ba21de511",
"classstd__vector__MR__BallPivotCandidate__MR__Allocator__MR__BallPivotCandidate.html#a225bddc46bbfcf427375f364004f9427",
"classstd__vector__MR__CurvePoint.html#ad7cd62f8c9c3553c09abb330c4a0e90d",
"classstd__vector__MR__FaceBitSet__MR__Allocator__MR__FaceBitSet.html#a4ec158bc6be3cbd3172581c643571535",
"classstd__vector__MR__FittedSmoothSurface__MR__Allocator__MR__FittedSmoothSurface.html#ac79d2984430f7350cd0af5f7013e43ad",
"classstd__vector__MR__Heap__float__MR__GraphVertId__std__greater__float__Element.html",
"classstd__vector__MR__Line3d__MR__Allocator__MR__Line3d.html#ae1332bbdc9b8dc54011cf43b9d15cb68",
"classstd__vector__MR__MeshTexture__MR__Allocator__MR__MeshTexture.html#aca4d1c9de0aa1adc97cf93cc28caf2f3",
"classstd__vector__MR__ObjId__MR__Allocator__MR__ObjId.html#ac582061f96810ce78a226d668ed893c8",
"classstd__vector__MR__PointsLoad__NamedCloud.html",
"classstd__vector__MR__TextureId__MR__Allocator__MR__TextureId.html#a7139ae4d25d789fba902478ac6c0e2aa",
"classstd__vector__MR__VdbVolume.html#aa633c5b1141d4eed77df57afd3084382",
"classstd__vector__MR__Vector3i.html#aa1e3179b6e01efa29505173187a64c6f",
"classstd__vector__MR__ViewportMask.html#adbded9af1d7922c2336e25ac708415a8",
"classstd__vector__double.html#a02e1ef2c5cdd649d8b158ea071015eed",
"classstd__vector__size__t__MR__Allocator__size__t.html#a3a906782983fa65ed56502bf64f9d147",
"classstd__vector__std__pair__MR__EdgeId__MR__EdgeId.html#aea81914b62b7734fdce834a015f5387e",
"classstd__vector__std__shared__ptr__MR__ObjectLines.html#ad3868276d8bb242d5eb2f06e6d7a4f30",
"classstd__vector__std__vector__MR__EdgeId.html#aa801d0d491d570ac0a2a8bce02749183",
"classstd__vector__std__vector__MR__VertId.html#a9a650f5ba89ea7440732f5472a31b979",
"globals_q.html",
"index_8d_8mts.html#a215d06e51d13bed00a19f44fe1ed94cf",
"index_8d_8mts.html#a4362104b04dabeb08eedc91b4d3ac961",
"index_8d_8mts.html#a65bde5a17b6a21325816033adbbfbc08",
"index_8d_8mts.html#a87eee04250ddd3deb386e54d67ffa72f",
"index_8d_8mts.html#aab853b6e335470790102393ba9a3ce5e",
"index_8d_8mts.html#ad259e96f94bb0a92c82fba4d61f3be0d",
"index_8d_8mts.html#af72a155a3bd8657341ab3123d1fb8f76",
"namespaceLinesSave.html#a7546e8ccb1334d439a0c5dc53bbf6e35",
"namespaceMeshSave.html#aa4273a3d0b3234afdb736e2b791b4806",
"namespaceVoxelsLoad.html#ac765fae212c59bc93aef3c2ff6a7383c"
];

var SYNCONMSG = 'click to disable panel synchronization';
var SYNCOFFMSG = 'click to enable panel synchronization';
var LISTOFALLMEMBERS = 'List of all members';